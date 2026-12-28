import { API } from '../../../shared/api/api';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

interface AuthResponse {
  user: AuthUser;
}

export const authServices = {
  
  async register(data: RegisterPayload): Promise<AuthUser> {
    const res = await API.post<AuthResponse>('/api/auth/register', data);
    return res.data.user;
  },

  async login(data: LoginPayload): Promise<AuthUser> {
    const res = await API.post<AuthResponse>('/api/auth/login', data);
    return res.data.user;
  },

  async logout(): Promise<void> {
    await API.post('/api/auth/logout');
  },

  async me(): Promise<AuthUser> {
    const res = await API.get<AuthResponse>('/api/auth/me');
    return res.data.user;
  },
};