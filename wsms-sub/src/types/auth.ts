export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  expires_at: string;
  user: User;
}

export interface MeResponse {
  user: User;
}