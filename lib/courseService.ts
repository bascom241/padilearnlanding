import { apiClient } from "./apiClient";
import type { Course, CourseModule, Lesson, VideoUploadCredentials } from "./types";

export interface CreateCourseInput {
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  level?: string;
  price: number;
}

export const createCourse = async (data: CreateCourseInput): Promise<Course> => {
  const response = await apiClient.post("/courses", data);
  return response.data.data;
};

export const listCourses = async (params: Record<string, string> = {}): Promise<Course[]> => {
  const response = await apiClient.get("/courses", { params });
  return response.data.courses;
};

export const getCourse = async (courseId: string): Promise<Course> => {
  const response = await apiClient.get(`/courses/${courseId}`);
  return response.data.data;
};

export const updateCourse = async (courseId: string, data: Partial<CreateCourseInput>): Promise<Course> => {
  const response = await apiClient.patch(`/courses/${courseId}`, data);
  return response.data.data;
};

export const deleteCourse = async (courseId: string) => {
  await apiClient.delete(`/courses/${courseId}`);
};

export const submitCourseForReview = async (courseId: string): Promise<Course> => {
  const response = await apiClient.post(`/courses/${courseId}/submit-for-review`);
  return response.data.data;
};

export const approveCourse = async (courseId: string): Promise<Course> => {
  const response = await apiClient.post(`/courses/${courseId}/approve`);
  return response.data.data;
};

export const rejectCourse = async (courseId: string, reason?: string): Promise<Course> => {
  const response = await apiClient.post(`/courses/${courseId}/reject`, { reason });
  return response.data.data;
};

// Modules

export const createModule = async (
  courseId: string,
  data: { title: string; description: string },
): Promise<CourseModule> => {
  const response = await apiClient.post(`/courses/${courseId}/modules`, data);
  return response.data.data;
};

export const listModules = async (courseId: string): Promise<CourseModule[]> => {
  const response = await apiClient.get(`/courses/${courseId}/modules`);
  return response.data.data;
};

export const getModule = async (moduleId: string): Promise<CourseModule & { lessons: Lesson[] }> => {
  const response = await apiClient.get(`/modules/${moduleId}`);
  return response.data.data;
};

export const updateModule = async (
  moduleId: string,
  data: { title?: string; description?: string },
): Promise<CourseModule> => {
  const response = await apiClient.patch(`/modules/${moduleId}`, data);
  return response.data.data;
};

export const deleteModule = async (moduleId: string) => {
  await apiClient.delete(`/modules/${moduleId}`);
};

// Lessons

export const createLesson = async (
  moduleId: string,
  data: { title: string; description: string; isPreview?: boolean },
): Promise<Lesson> => {
  const response = await apiClient.post(`/modules/${moduleId}/lessons`, data);
  return response.data.data;
};

export const listLessons = async (moduleId: string): Promise<Lesson[]> => {
  const response = await apiClient.get(`/modules/${moduleId}/lessons`);
  return response.data.data;
};

export const getLesson = async (lessonId: string): Promise<Lesson> => {
  const response = await apiClient.get(`/lessons/${lessonId}`);
  return response.data.data;
};

export const updateLesson = async (
  lessonId: string,
  data: { title?: string; description?: string; isPreview?: boolean },
): Promise<Lesson> => {
  const response = await apiClient.patch(`/lessons/${lessonId}`, data);
  return response.data.data;
};

export const deleteLesson = async (lessonId: string) => {
  await apiClient.delete(`/lessons/${lessonId}`);
};

// Video

export const initiateVideoUpload = async (
  lessonId: string,
  title: string,
): Promise<VideoUploadCredentials> => {
  const response = await apiClient.post(`/lessons/${lessonId}/video`, { title });
  return response.data.data;
};

export const getLessonVideo = async (lessonId: string) => {
  const response = await apiClient.get(`/lessons/${lessonId}/video`);
  return response.data.data;
};

export const deleteLessonVideo = async (lessonId: string) => {
  await apiClient.delete(`/lessons/${lessonId}/video`);
};
