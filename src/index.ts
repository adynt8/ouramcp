import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { OuraClient } from "./oura.js";

// Global state for reuse in Workers
// Note: In a highly scalable environment, this might be reset, but for MCP connection it generally works
// if the client reconnects or if the worker stays warm.
let transport: WebStandardStreamableHTTPServerTransport | null = null;
let server: McpServer | null = null;

async function initServer(env: any) {
    if (server && transport) return { server, transport };

    const token = env.OURA_ACCESS_TOKEN;
    // We allow starting without token to show error in tools if needed, or just fail cleanly.
    // Ideally we should fail if no token.
    const oura = new OuraClient(token || "");

    server = new McpServer({
        name: "oura-mcp",
        version: "1.0.0"
    });

    server.tool(
        "get_daily_sleep",
        {
            start_date: z.string().describe("Start date in YYYY-MM-DD format"),
            end_date: z.string().describe("End date in YYYY-MM-DD format"),
        },
        async ({ start_date, end_date }) => {
            const data = await oura.getDailySleep(start_date, end_date);
            return {
                content: [{ type: "text", text: JSON.stringify(data, null, 2) }]
            };
        }
    );

    server.tool(
        "get_daily_activity",
        {
            start_date: z.string().describe("Start date in YYYY-MM-DD format"),
            end_date: z.string().describe("End date in YYYY-MM-DD format"),
        },
        async ({ start_date, end_date }) => {
            const data = await oura.getDailyActivity(start_date, end_date);
            return {
                content: [{ type: "text", text: JSON.stringify(data, null, 2) }]
            };
        }
    );

    server.tool(
        "get_daily_readiness",
        {
            start_date: z.string().describe("Start date in YYYY-MM-DD format"),
            end_date: z.string().describe("End date in YYYY-MM-DD format"),
        },
        async ({ start_date, end_date }) => {
            const data = await oura.getDailyReadiness(start_date, end_date);
            return {
                content: [{ type: "text", text: JSON.stringify(data, null, 2) }]
            };
        }
    );
    
    server.tool(
        "get_personal_info",
        {},
        async () => {
            const data = await oura.getPersonalInfo();
            return {
                content: [{ type: "text", text: JSON.stringify(data, null, 2) }]
            };
        }
    );

    // Use WebStandardStreamableHTTPServerTransport for Cloudflare Workers
    transport = new WebStandardStreamableHTTPServerTransport();
    await server.connect(transport);
    
    return { server, transport };
}

export default {
    async fetch(request: Request, env: any, ctx: any): Promise<Response> {
        const { transport } = await initServer(env);
        if (!transport) return new Response("Server error", { status: 500 });
        return transport.handleRequest(request);
    }
}
