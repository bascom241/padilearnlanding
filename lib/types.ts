export type UserRole = "student" | "instructor" | "admin";

export interface Profile {
  id?: string;
  fullName: string;
  email: string;
  role: UserRole;
  isEmailSent: boolean;
  bio?: string;
  avatarUrl?: string;
}

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface InstructorApplication {
  _id: string;
  user: string | { _id: string; fullName: string; email: string; role: UserRole };
  motivation: string;
  status: ApplicationStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

export type CourseStatus = "draft" | "pending" | "published" | "rejected";
export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface Course {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  level: CourseLevel;
  price: number;
  isPublished: boolean;
  status: CourseStatus;
  rejectionReason?: string;
  instructor: string | { _id: string; fullName: string; email: string };
  createdAt: string;
}

export interface CourseModule {
  _id: string;
  course: string;
  title: string;
  description: string;
  order: number;
  lessonCount: number;
  duration: number;
}

export interface Lesson {
  _id: string;
  module: string;
  title: string;
  description: string;
  order: number;
  isPreview: boolean;
  video?: LessonVideo | null;
}

export type VideoStatus = "created" | "uploading" | "processing" | "ready" | "failed";

export interface LessonVideo {
  _id: string;
  bunnyVideoId: string;
  title: string;
  duration: number;
  status: VideoStatus;
}

export interface VideoUploadCredentials {
  video: LessonVideo;
  uploadCredentials: {
    videoId: string;
    libraryId: string;
    uploadEndpoint: string;
    signature: string;
    expirationTime: number;
  };
}
