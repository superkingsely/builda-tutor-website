import { showToast } from "@/lib";
import { useApiQuery, useApiPagination, useApiMutation } from "@/lib/api/hooks";
import { queryClient } from "@/lib/api/query-client";
import { PaginatedResponse } from "@/types/api";
import { apiConfig, buildEndpoint } from "@/lib/api/config";

interface StudentCourse {
  id: number;
  title: string;
  description: string;
  progress: number;
  instructor: string;
  thumbnail: string;
  rating?: number;
  students?: string;
  status?: string;
}

interface StudentProgress {
  id: number;
  courseId: number;
  courseName: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  lastAccessed: string;
}

interface Quiz {
  id: number;
  title: string;
  courseId: number;
  questions: number;
  duration: number;
  status: "Completed" | "Pending" | "In Progress";
  score?: number;
}

// Get student courses with pagination
export function useGetStudentCourses(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<StudentCourse>>(
    ["student", "courses"],
    apiConfig.endpoints.student.courses,
    page,
    limit
  );
}

// Get single course by ID
export function useGetStudentCourseById(id: string) {
  return useApiQuery<StudentCourse>(
    ["student", "course", id],
    buildEndpoint(apiConfig.endpoints.student.courseById, id),
    {
      enabled: !!id,
    }
  );
}

// Get student progress
export function useGetStudentProgress(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<StudentProgress>>(
    ["student", "progress"],
    apiConfig.endpoints.student.progress,
    page,
    limit
  );
}

// Get single progress by ID
export function useGetStudentProgressById(id: string) {
  return useApiQuery<StudentProgress>(
    ["student", "progress", id],
    buildEndpoint(apiConfig.endpoints.student.progressById, id),
    {
      enabled: !!id,
    }
  );
}

// Get student quizzes
export function useGetStudentQuiz(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Quiz>>(
    ["student", "quiz"],
    apiConfig.endpoints.student.quiz,
    page,
    limit
  );
}

// Get single quiz by ID
export function useGetStudentQuizById(id: string) {
  return useApiQuery<Quiz>(
    ["student", "quiz", id],
    buildEndpoint(apiConfig.endpoints.student.quizById, id),
    {
      enabled: !!id,
    }
  );
}

// Student profile
interface StudentProfile {
  fullName: string;
  email: string;
  phoneNumber: string;
  age: string;
  country: string;
  guardianName: string;
  guardianEmail: string;
  guardianPhone: string;
}

export function useGetStudentProfile() {
  return useApiQuery<StudentProfile>(
    ["student", "profile"],
    apiConfig.endpoints.student.profile
  );
}

export function useUpdateStudentProfile() {
  return useApiMutation<any, StudentProfile>(
    apiConfig.endpoints.student.updateProfile,
    "PUT",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["student", "profile"] });
        showToast({
          type: "success",
          message: "Profile updated successfully!",
        });
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg || "Failed to update profile",
        });
      },
    }
  );
}

// Delete student account
export function useDeleteStudentAccount() {
  return useApiMutation<any, { reason: string }>(
    apiConfig.endpoints.student.deleteAccount,
    "DELETE",
    {
      onSuccess: () => {
        showToast({
          type: "success",
          message: "Account deleted successfully!",
        });
        // Clear auth and redirect to login
        if (typeof window !== "undefined") {
          window.location.href = "/auth/login";
        }
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg || "Failed to delete account",
        });
      },
    }
  );
}
