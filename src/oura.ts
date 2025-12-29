import { z } from 'zod';

const OURA_API_URL = "https://api.ouraring.com/v2";

export class OuraClient {
    private token: string;

    constructor(token: string) {
        this.token = token;
    }

    private async fetch(endpoint: string, params: Record<string, string> = {}) {
        const url = new URL(`${OURA_API_URL}${endpoint}`);
        Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, value));
        
        const response = await fetch(url.toString(), {
            headers: {
                'Authorization': `Bearer ${this.token}`
            }
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Oura API error: ${response.status} ${response.statusText} - ${text}`);
        }

        return await response.json();
    }

    async getDailySleep(startDate: string, endDate: string) {
        return this.fetch('/usercollection/daily_sleep', { start_date: startDate, end_date: endDate });
    }

    async getDailyActivity(startDate: string, endDate: string) {
        return this.fetch('/usercollection/daily_activity', { start_date: startDate, end_date: endDate });
    }

    async getDailyReadiness(startDate: string, endDate: string) {
        return this.fetch('/usercollection/daily_readiness', { start_date: startDate, end_date: endDate });
    }

    async getSleep(startDate: string, endDate: string) {
        return this.fetch('/usercollection/sleep', { start_date: startDate, end_date: endDate });
    }

    async getActivity(startDate: string, endDate: string) {
        return this.fetch('/usercollection/activity', { start_date: startDate, end_date: endDate });
    }

    async getReadiness(startDate: string, endDate: string) {
        return this.fetch('/usercollection/readiness', { start_date: startDate, end_date: endDate });
    }
    
    async getPersonalInfo() {
        return this.fetch('/usercollection/personal_info');
    }
}
