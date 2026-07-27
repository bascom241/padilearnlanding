import { apiClient } from "./apiClient";
import type { Profile } from "./types";

export const registerUser = async (data: { fullName: string; email: string; password: string }) => {
  const response = await apiClient.post("/auth/register", data);
  return response.data.data;
};

export const verifyEmail = async (code: string) => {
  const response = await apiClient.post("/auth/verify", { code });
  return response.data.data as { accessToken: string; refreshToken: string };
};

export const loginUser = async (data: { email: string; password: string }) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data.data as { accessToken: string; refreshToken: string };
};

export const getProfile = async (): Promise<Profile> => {
  const response = await apiClient.get("/profile");
  return response.data.data;
};
