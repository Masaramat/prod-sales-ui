import api from "../../api/axiosInstance";
import type { UserResponse } from "../../api/models/index.ts";

interface LoginPayload {
  username: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: UserResponse;
}

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};
