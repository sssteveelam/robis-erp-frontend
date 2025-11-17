// Sử dụng axios, cần gửi data ở dạng form:
import axios from 'axios';
import { API_URL } from './api';

// src/services/auth.ts
export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const params = new URLSearchParams();
  params.append('username', payload.username);
  params.append('password', payload.password);
  params.append('grant_type', 'password');
  const response = await axios.post(`${API_URL}/api/v1/auth/login`, params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  return response.data as LoginResponse;
}
