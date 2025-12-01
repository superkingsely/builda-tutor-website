// src/hooks/useAdminStudents.ts
import { showToast } from "@/lib";
import {
  useApiQuery,
  useApiPagination,
  useApiSearch,
  useApiMutation,
} from "@/lib/api/hooks";
import { queryClient } from "@/lib/api/query-client";
import { PaginatedResponse, Student } from "@/types/api";
import { apiConfig, buildEndpoint } from "@/lib/api/config";
import { useState } from "react";

// Get all students with pagination
export function useAdminStudents(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Student>>(
    ["admin", "students"],
    apiConfig.endpoints.admin.students,
    page,
    limit
  );
}

// Get single student by ID
export function useAdminStudentById(id: string) {
  return useApiQuery<Student>(
    ["admin", "student", id],
    buildEndpoint(apiConfig.endpoints.admin.studentById, id),
    {
      enabled: !!id,
    }
  );
}

// Search students
export function useAdminStudentSearch() {
  const [searchTerm, setSearchTerm] = useState("");

  const query = useApiSearch<PaginatedResponse<Student>>(
    ["admin", "students", "search"],
    apiConfig.endpoints.admin.searchStudents,
    searchTerm
  );

  return {
    ...query,
    searchTerm,
    setSearchTerm,
  };
}

interface CreateStudentData {
  name: string;
  email: string;
  phoneNumber: string;
  age: string;
  gender?: string;
  country?: string;
  guardianName?: string;
  guardianPhone?: string;
}

// Create student
export function useCreateStudent() {
  return useApiMutation<any, CreateStudentData>(
    apiConfig.endpoints.admin.createStudent,
    "POST",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin", "students"] });
        showToast({
          type: "success",
          message: "Student created successfully!",
        });
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg || "Failed to create student",
        });
      },
    }
  );
}

// Update student
export function useUpdateStudent() {
  return useApiMutation<any, CreateStudentData & { id: string }>(
    (variables) =>
      buildEndpoint(apiConfig.endpoints.admin.updateStudent, variables.id),
    "PUT",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin", "students"] });
        showToast({
          type: "success",
          message: "Student updated successfully!",
        });
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg || "Failed to update student",
        });
      },
    }
  );
}

// Delete student
export function useDeleteStudent() {
  return useApiMutation<any, { id: string }>(
    (variables) =>
      buildEndpoint(apiConfig.endpoints.admin.deleteStudent, variables.id),
    "DELETE",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin", "students"] });
        showToast({
          type: "success",
          message: "Student deleted successfully!",
        });
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg || "Failed to delete student",
        });
      },
    }
  );
}
