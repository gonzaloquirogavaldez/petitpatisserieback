export interface AuthResponse {
  ok: boolean;
  uid?: string;
  name?: string;
  email?: string;
  token?: string;
  msg?: string;
  rol?:boolean;
}

export interface Usuario {
  uid: string;
  name: string;
  email: string;
  rol:boolean;
}
