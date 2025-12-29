# Oura MCP Server on Cloudflare Workers

This is a Model Context Protocol (MCP) server for Oura Ring, designed to run on Cloudflare Workers. It allows AI assistants (like those on Poe.com) to access your Oura data.

## Features

- **Daily Sleep**: Get daily sleep summaries.
- **Daily Activity**: Get daily activity summaries.
- **Daily Readiness**: Get daily readiness summaries.
- **Personal Info**: Get personal profile information.

## Prerequisites

- **Cloudflare Account**: To deploy the worker.
- **Oura Personal Access Token**: 
    1. Go to [Oura Cloud](https://cloud.ouraring.com/personal-access-tokens).
    2. Create a new Personal Access Token.

## Setup & Deployment

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Secrets**:
   You need to set your Oura Access Token as a secret in Cloudflare.
   ```bash
   npx wrangler secret put OURA_ACCESS_TOKEN
   # Enter your token when prompted
   ```

3. **Deploy**:
   ```bash
   npx wrangler deploy
   ```

   After deployment, you will get a URL like `https://oura-mcp-worker.<your-subdomain>.workers.dev`.

## Usage with Poe.com (or other MCP Clients)

1. Go to Poe.com (or your MCP client settings).
2. Add a new MCP Server.
3. Enter the URL of your deployed worker (e.g., `https://oura-mcp-worker.adyn.workers.dev`).
   - If asked for "Type", select "SSE" or "HTTP".

## Development

To run locally (note: local dev might not persist state reliably for all clients, but works for testing):

```bash
npx wrangler dev
```
# ouramcp
