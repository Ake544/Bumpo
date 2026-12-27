import axios from 'axios';

import { api } from '@/lib/api';

import type {
  AuthTokens,
  LoginPayload,
  SignupPayload,
} from './types';

export class AuthApiError extends Error {
  status: number;

  constructor(message: string, status = 0) {
    super(message);
    this.name = 'AuthApiError';
    this.status = status;
  }
}

function messageFromResponse(data: unknown, status: number): string {
  if (status === 409) {
    return 'That email is already registered. Switch to Log in instead.';
  }
  if (status === 429) {
    return 'Too many attempts. Wait a moment and try again.';
  }
  if (status === 401) {
    return 'Invalid email or password.';
  }

  if (data && typeof data === 'object' && 'detail' in data) {
    const detail = (data as { detail?: unknown }).detail;
    if (typeof detail === 'string' && detail.trim()) {
      return detail;
    }
    if (Array.isArray(detail)) {
      const first = detail.find(
        (item): item is { msg: string } =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as { msg?: unknown }).msg === 'string'
      );
      if (first) {
        return first.msg;
      }
    }
  }

  if (status === 422) {
    return 'Check your details and try again.';
  }

  return 'Something went wrong. Try again.';
}

function toAuthApiError(error: unknown): AuthApiError {
  if (error instanceof AuthApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    if (!error.response) {
      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        return new AuthApiError(
          'Bumpo is taking too long to respond. Try again in a moment.',
          0
        );
      }
      return new AuthApiError(
        "Can't reach Bumpo right now. Check your connection and try again.",
        0
      );
    }
    const { status, data } = error.response;
    return new AuthApiError(messageFromResponse(data, status), status);
  }

  return new AuthApiError('Something went wrong. Try again.');
}

function assertTokens(data: unknown): AuthTokens {
  if (
    data &&
    typeof data === 'object' &&
    typeof (data as AuthTokens).access_token === 'string' &&
    typeof (data as AuthTokens).refresh_token === 'string'
  ) {
    return data as AuthTokens;
  }

  throw new AuthApiError('Unexpected response from the server. Try again.');
}

const AUTH_REQUEST_TIMEOUT_MS = 30_000;

const authRequestConfig = { timeout: AUTH_REQUEST_TIMEOUT_MS };

export async function signupRequest(
  payload: SignupPayload
): Promise<AuthTokens> {
  try {
    const response = await api.signup(payload, authRequestConfig);
    return assertTokens(response.data);
  } catch (error) {
    throw toAuthApiError(error);
  }
}

export async function loginRequest(payload: LoginPayload): Promise<AuthTokens> {
  try {
    const response = await api.login(payload, authRequestConfig);
    return assertTokens(response.data);
  } catch (error) {
    throw toAuthApiError(error);
  }
}
