import { showToast } from "@/lib";
import { useApiQuery, useApiPagination, useApiMutation } from "@/lib/api/hooks";
import { queryClient } from "@/lib/api/query-client";
import { PaginatedResponse } from "@/types/api";
import { apiConfig, buildEndpoint } from "@/lib/api/config";
import { getCookie } from "cookies-next/client";
import { useMemo } from "react";

export interface BaseApiResponse<T = any> {
  responseCode: string;
  responseMsg: string;
  responseData: T;
}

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

export interface CourseApiResponseData {
  categories: string[][];
  courses: CourseItem[];
  totalPages?: number;
  currentPage?: number;
  totalItems?: number;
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

export interface Lesson {
  _id: string;
  title: string;
  videoUrl?: string;
  serialNum: number;
  moduleId: string;
  duration?: string; // optional if your API adds it later
  order?: number; // optional, for UI numbering
  completed?: boolean; // Add this if not present
  isQuiz?: boolean;
}

export interface Module {
  _id: string;
  title: string;
  sequenceNum: number;
  courseId: string;
  lessons: Lesson[];
}

export interface CourseDetailItem {
  _id: string;
  category: string;
  title: string;
  description: string;
  examRequired: boolean;
  difficulty: string;
  duration: string;
  url: string;
  price: number;
  ratings: number;
  reviewCount: number;
  modules: Module[];
  instructor?: string;
  whatYouWillLearn?: string[];
  requirements?: string[];
}

export interface StudentProgress {
  courseId: string;
  courseTitle: string;
  courseImgUrl: string;
  totalLessons: number;
  completedLessons: number;
  percentage: string;
  difficulty: string;
  duration: string;
  examRequired: boolean;
  examPassed: boolean;
  isCourseCompleted: boolean;
}

export type CourseApiResponse = BaseApiResponse<CourseApiResponseData>;
export type CourseProgressResponse = BaseApiResponse<StudentProgress[]>;
export type CourseDetailResponse = BaseApiResponse<CourseDetailItem>;

export function useGetCourses(page: number = 1, limit: number = 6) {
  const token = getCookie("auth_token");

  const query = useApiQuery<CourseApiResponse>(
    ["courses"],
    apiConfig.endpoints.student.courses,
    { enabled: !!token }
  );

  const processed = useMemo(() => {
    const data = query.data?.responseData;
    if (!data) return null;

    const backendPaginated =
      data.totalPages !== undefined && data.currentPage !== undefined;

    if (backendPaginated) {
      return {
        categories: data.categories,
        courses: data.courses,
        totalPages: data.totalPages!,
        currentPage: data.currentPage!,
      };
    }

    // Frontend fallback pagination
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
    data: processed,
  };
}

export function useGetCourseById(courseId: string) {
  return useApiQuery<CourseDetailResponse>(
    ["course", courseId],
    buildEndpoint(apiConfig.endpoints.student.courseById, courseId),
    {
      enabled: !!courseId,
    }
  );
}

export function useRegisterCourse(courseId: string) {
  const token = getCookie("auth_token");

  const query = useApiQuery<BaseApiResponse>(
    ["register-course", courseId],
    buildEndpoint(apiConfig.endpoints.student.registerCourse, courseId),
    { enabled: false } // manual call only
  );

  // Wrap the manual trigger
  const register = async () => {
    try {
      const result = await query.refetch();
      const data = result.data;

      if (data) {
        showToast({
          type: "success",
          message: data.responseData || "Course registration successful!",
        });
      } else {
        showToast({
          type: "error",
          message: "No response from server.",
        });
      }
    } catch (error: any) {
      showToast({
        type: "error",
        message:
          error.response?.data?.responseMsg || "Failed to register for course",
      });
    }
  };

  return { ...query, register };
}

export function useGetCoursesProgress() {
  const token = getCookie("auth_token");

  return useApiQuery<CourseProgressResponse>(
    ["courses-progress"],
    apiConfig.endpoints.student.courseProgress,
    {
      enabled: !!token,
    }
  );
}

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
