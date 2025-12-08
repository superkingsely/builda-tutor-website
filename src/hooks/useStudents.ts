import { showToast } from "@/lib";
import { useApiQuery, useApiMutation } from "@/lib/api/hooks";
import { queryClient } from "@/lib/api/query-client";
import { apiConfig, buildEndpoint } from "@/lib/api/config";
import { getCookie } from "cookies-next/client";
import { useRouter } from "next/navigation";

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

export interface QuizOption {
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
  type: "single" | "multiple" | string;
}

export interface LessonQuiz {
  _id: string;
  lessonId: string;
  passMark: number;
  questions: QuizQuestion[];
}

export interface Lesson {
  _id: string;
  title: string;
  videoUrl?: string;
  serialNum: number;
  moduleId: string;
  duration?: string;
  order?: number;
  completed?: boolean;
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

export interface SubmitQuizPayload {
  courseId: string;
  moduleId: string;
  lessonId: string;
  quizScore: number;
}

export type CourseApiResponse = BaseApiResponse<CourseApiResponseData>;
export type CourseProgressResponse = BaseApiResponse<StudentProgress[]>;
export type CourseDetailResponse = BaseApiResponse<CourseDetailItem>;
export type QuizApiResponse = BaseApiResponse<LessonQuiz[]>;

export function useGetCourses() {
  const token = getCookie("auth_token");

  return useApiQuery<CourseApiResponse>(
    ["courses"],
    apiConfig.endpoints.student.courses,
    {
      enabled: !!token,
    }
  );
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

export function useGetStudentProgressById(id: string) {
  return useApiQuery<StudentProgress>(
    ["student", "progress", id],
    buildEndpoint(apiConfig.endpoints.student.progressById, id),
    {
      enabled: !!id,
    }
  );
}

export function useFetchQuizLessonById(
  lessonId: string,
  options?: { enabled?: boolean }
) {
  const token = getCookie("auth_token");

  return useApiQuery<QuizApiResponse>(
    ["quiz-by-lesson-id", lessonId],
    buildEndpoint(apiConfig.endpoints.student.quizByLessonId, lessonId),
    {
      enabled: !!token && !!lessonId && options?.enabled,
    }
  );
}

export function useSubmitStudLessonQuiz() {
  const router = useRouter();

  return useApiMutation<BaseApiResponse, SubmitQuizPayload>(
    apiConfig.endpoints.student.submitQuiz,
    "POST",
    {
      onSuccess: (data) => {
        showToast({
          type: "success",
          message: data.responseMsg || "Quiz Submitted successful!",
        });
        router.push("/auth/login");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseData ||
            "Failed to submit. Please try again.",
        });
      },
    }
  );
}

// Get student quizzes
export function useGetStudentQuiz() {
  const token = getCookie("auth_token");

  return useApiQuery<QuizApiResponse>(
    ["quiz"],
    apiConfig.endpoints.student.quiz,
    {
      enabled: !!token,
    }
  );
}

// Get single quiz by ID
export function useGetStudentQuizById(id: string) {
  const token = getCookie("auth_token");

  return useApiQuery<QuizApiResponse>(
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
