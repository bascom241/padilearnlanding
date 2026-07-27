import { apiClient } from "./apiClient";
import type { InstructorApplication } from "./types";

export const applyForInstructor = async (motivation: string): Promise<InstructorApplication> => {
  const response = await apiClient.post("/instructor-applications", { motivation });
  return response.data.data;
};

export const getMyApplication = async (): Promise<InstructorApplication | null> => {
  const response = await apiClient.get("/instructor-applications/me");
  return response.data.data;
};

export const listApplications = async (status?: string): Promise<InstructorApplication[]> => {
  const response = await apiClient.get("/instructor-applications", { params: status ? { status } : {} });
  return response.data.data;
};

export const approveApplication = async (applicationId: string) => {
  await apiClient.post(`/instructor-applications/${applicationId}/approve`);
};

export const rejectApplication = async (applicationId: string) => {
  await apiClient.post(`/instructor-applications/${applicationId}/reject`);
};
