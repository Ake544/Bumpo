import { BumpoClient } from '@bumpo/api-client';

export const api = new BumpoClient({
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000',
});
