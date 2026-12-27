// @bumpo/api-client
// Generated TypeScript API client from the Bumpo FastAPI OpenAPI spec.
// Regenerate with: make generate-client  (apps/api/scripts/generate_openapi_client.py)

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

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

  async signup(
    body: {
      email: string;
      password: string;
      country_code: string;
      city?: string;
      language?: string;
    },
    config?: AxiosRequestConfig
  ) {
    return this.client.post('/v1/auth/signup', body, config);
  }
  async login(body: { email: string; password: string }, config?: AxiosRequestConfig) {
    return this.client.post('/v1/auth/login', body, config);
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

  // ---- Connections ----
  async listConnections(params?: { status?: string }) {
    return this.client.get('/v1/connections', { params });
  }
  async connectPeer(body: { peer_id: string }) {
    return this.client.post('/v1/connections', body);
  }
  async acceptConnection(connectionId: string) {
    return this.client.post(`/v1/connections/${connectionId}/accept`);
  }
  async declineConnection(connectionId: string) {
    return this.client.post(`/v1/connections/${connectionId}/decline`);
  }

  // ---- Resources ----
  async createResource(body: { pod_id: string; title: string; url: string; kind?: string }) {
    return this.client.post('/v1/resources', body);
  }
  async listResources(podId: string) {
    return this.client.get(`/v1/resources/pods/${podId}`);
  }
  async deleteResource(resourceId: string) {
    return this.client.delete(`/v1/resources/${resourceId}`);
  }

  // ---- Sprint tasks ----
  async createSprintTask(body: { pod_id: string; title: string; status?: string; assignee_id?: string }) {
    return this.client.post('/v1/sprint-tasks', body);
  }
  async listSprintTasks(podId: string) {
    return this.client.get(`/v1/sprint-tasks/pods/${podId}`);
  }
  async updateSprintTask(taskId: string, body: { title?: string; status?: string; assignee_id?: string }) {
    return this.client.patch(`/v1/sprint-tasks/${taskId}`, body);
  }
  async deleteSprintTask(taskId: string) {
    return this.client.delete(`/v1/sprint-tasks/${taskId}`);
  }

  // ---- Notifications ----
  async listNotifications(params?: { unread_only?: boolean }) {
    return this.client.get('/v1/notifications', { params });
  }
  async markNotificationsRead(body: { notification_ids: string[] }) {
    return this.client.post('/v1/notifications/mark-read', body);
  }

  // ---- Teams ----
  async createTeam(body: { pod_id: string; name: string }) {
    return this.client.post('/v1/teams', body);
  }
  async listTeams(podId: string) {
    return this.client.get(`/v1/teams/pods/${podId}`);
  }

  // ---- Endorsements ----
  async createEndorsement(body: { pod_id: string; endorsee_id: string }) {
    return this.client.post('/v1/endorsements', body);
  }
  async listEndorsements(podId: string) {
    return this.client.get(`/v1/endorsements/pods/${podId}`);
  }

  // ---- Health ----
  async health() {
    return this.client.get('/health');
  }

  // ---- Stubbed endpoints (501 until implemented) ----
  async stub() {
    return this.client.get('/v1/_stub');
  }
}

export const createBumpoClient = (options?: BumpoClientOptions) =>
  new BumpoClient(options);

export default BumpoClient;
