import { showToast } from "@/lib";
import { useApiQuery, useApiPagination, useApiMutation } from "@/lib/api/hooks";
import { queryClient } from "@/lib/api/query-client";
import { PaginatedResponse } from "@/types/api";
import { apiConfig, buildEndpoint } from "@/lib/api/config";
import { getCookie } from "cookies-next/client";
import { useMemo } from "react";

export interface CourseItem {
  _id: string;
  category: string;
  title: string;
  url: string;
  price: number;
  ratings: number;
  reviewCount: number;
  status?: string;
}

export interface CourseApiResponse {
  responseCode: string;
  responseMsg: string;
  responseData: {
    categories: string[][];
    courses: CourseItem[];
    totalPages?: number;
    currentPage?: number;
    totalItems?: number;
  };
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
export function useGetCourses(page: number = 1, limit: number = 6) {
  const token = getCookie("auth_token");

  const query = useApiQuery<CourseApiResponse>(
    ["courses"],
    apiConfig.endpoints.student.courses,
    {
      enabled: !!token, // prevents fetch before login
    }
  );

  // Hybrid pagination: backend-first, fallback to frontend
  const processed = useMemo(() => {
    const data = query.data?.responseData;
    if (!data) return null;

    const backendPaginated =
      data.totalPages !== undefined && data.currentPage !== undefined;

    // Use backend pagination if available
    if (backendPaginated) {
      return {
        categories: data.categories,
        courses: data.courses,
        totalPages: data.totalPages!,
        currentPage: data.currentPage!,
      };
    }

    // Fallback: Frontend pagination
    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      categories: data.categories,
      courses: data.courses.slice(start, end),
      totalPages: Math.ceil(data.courses.length / limit),
      currentPage: page,
    };
  }, [query.data, page, limit]);

  return {
    ...query,
    data: processed, // override with hybrid pagination layer
  };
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
