import type { ApiResponse, OilPrice } from '../types/oil';
import type { AuthResponse, MeResponse } from '../types/auth';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

async function parseJSON<T>(response: Response): Promise<T> {
  const json = (await response.json()) as T | { error?: string };
  if (!response.ok) {
    const message = (json as { error?: string }).error || response.statusText;
    throw new Error(message);
  }
  return json as T;
}

export const fetchPrices = async (oilType?: string): Promise<OilPrice[]> => {
  const url = new URL('/api/v1/list', window.location.origin);
  if (oilType) {
    url.searchParams.append('oil_type', oilType);
  }

  const response = await fetch(url.toString());
  const json = await parseJSON<ApiResponse<OilPrice[]>>(response);
  return json.data;
};

export const pullPrices = async (token: string): Promise<OilPrice[]> => {
  const response = await fetch('/api/v1/pull', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const json = await parseJSON<ApiResponse<OilPrice[]>>(response);
  return json.data;
};

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const response = await fetch('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJSON<AuthResponse>(response);
};

export const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const response = await fetch('/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJSON<AuthResponse>(response);
};

export const getMe = async (token: string): Promise<MeResponse> => {
  const response = await fetch('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseJSON<MeResponse>(response);
};

// Interface สำหรับ Payload (ข้อมูลที่จะส่งไป)
interface SubscribePayload {
  plan: string;
}
export const subscribePlan = async (payload: SubscribePayload): Promise<{ success: boolean; message: string }> => {
  const token = localStorage.getItem('token'); 
  
  const response = await fetch('/api/v1/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  return parseJSON<{ success: boolean; message: string }>(response);
};