import { showToast } from "@/lib";
import {
  useApiQuery,
  useApiPagination,
  useApiSearch,
  useApiMutation,
} from "@/lib/api/hooks";
import { PaginatedResponse, Student } from "@/types/api";

export function useGetStudentCourses(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Student>>(
    ["students"],
    "/courses",
    page,
    limit
  );
}

export function useGetStudentProgress(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Student>>(
    ["students"],
    "/progress/all",
    page,
    limit
  );
}

export function useGetStudentQuiz(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Student>>(
    ["students"],
    "/quiz",
    page,
    limit
  );
}
