import { apiClient } from "./apiClient";

export const joinWaitlist = async (email: string) => {
  await apiClient.post("/waitlist", { email });
};
