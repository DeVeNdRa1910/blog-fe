export interface LoginResponse {
  access_token: string;
  token_type: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface SigninResponse {
  id: string;
  name: string;
  email: string;
  message?: string;
}

export interface AuthError {
  detail: string;
}

