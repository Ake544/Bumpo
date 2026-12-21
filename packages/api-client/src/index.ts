// @bumpo/api-client
// Generated TypeScript API client from the Bumpo FastAPI OpenAPI spec.
// Regenerate with: make generate-client  (apps/api/scripts/generate_openapi_client.py)

import axios, { AxiosInstance } from 'axios';

export type Json = Record<string, unknown>;

export interface BumpoClientOptions {
  baseUrl?: string;
  headers?: Record<string, string>;
}

export class BumpoClient {
  private readonly client: AxiosInstance;

  constructor(options: BumpoClientOptions = {}) {
    this.client = axios.create({
      baseURL: options.baseUrl ?? 'http://localhost:8000',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  }

  setAuthToken(token: string) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  async signup(body: {
    email: string;
    password: string;
    country_code: string;
    city?: string;
    language?: string;
  }) {
    return this.client.post('/v1/auth/signup', body);
  }
  async login(body: { email: string; password: string }) {
    return this.client.post('/v1/auth/login', body);
  }
  async refresh(body: { refresh_token: string }) {
    return this.client.post('/v1/auth/refresh', body);
  }
  async me() {
    return this.client.get('/v1/me');
  }

  async listPods(params?: { status?: string; country?: string }) {
    return this.client.get('/v1/pods', { params });
  }
  async getPod(podId: string) {
    return this.client.get(`/v1/pods/${podId}`);
  }
  async createPod(body: {
    title: string;
    problem_summary: string;
    category: string;
    country_code: string;
    city?: string;
  }) {
    return this.client.post('/v1/pods', body);
  }
  async publishPod(podId: string) {
    return this.client.post(`/v1/pods/${podId}/publish`);
  }

  async listApplications(podId: string) {
    return this.client.get(`/v1/pods/${podId}/applications`);
  }
  async apply(roleId: string, body: { quick_pitch: string }) {
    return this.client.post(`/v1/roles/${roleId}/applications`, body);
  }
  async acceptApplication(applicationId: string) {
    return this.client.post(`/v1/applications/${applicationId}/accept`);
  }
  async getMessages(conversationId: string, params?: { limit?: number; cursor?: string }) {
    return this.client.get(`/v1/conversations/${conversationId}/messages`, { params });
  }
  async sendMessage(conversationId: string, body: { kind?: string; body?: string; client_msg_id?: string; reply_to?: string }) {
    return this.client.post(`/v1/conversations/${conversationId}/messages`, body);
  }

  async health() {
    return this.client.get('/health');
  }

  async stub() {
    return this.client.get('/v1/_stub');
  }
}

export const createBumpoClient = (options?: BumpoClientOptions) =>
  new BumpoClient(options);

export default BumpoClient;
