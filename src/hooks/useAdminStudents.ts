import { showToast } from "@/lib";
import {
  useApiQuery,
  useApiPagination,
  useApiSearch,
  useApiMutation,
} from "@/lib/api/hooks";
import { queryClient } from "@/lib/api/query-client";
import { PaginatedResponse, Student } from "@/types/api";
import { useState } from "react";

export function useAdminStudents(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Student>>(
    ["admin", "students"],
    "/admin/students",
    page,
    limit
  );
}

export function useAdminStudentById(id: string) {
  return useApiQuery<Student>(
    ["admin", "student", id],
    `/admin/students/${id}`,
    {
      enabled: !!id,
    }
  );
}

export function useAdminStudentSearch() {
  const [searchTerm, setSearchTerm] = useState("");

  const query = useApiSearch<PaginatedResponse<Student>>(
    ["admin", "students", "search"],
    "/admin/students/search",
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
  country: string;
}

export function useCreateStudent() {
  return useApiMutation<any, CreateStudentData>("/admin/students", "post", {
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
        message: error.response?.data?.message || "Failed to create student",
      });
    },
  });
}

export function useUpdateStudent() {
  return useApiMutation<any, CreateStudentData & { id: string }>(
    (variables) => `/admin/students/${variables.id}`,
    "put",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin", "students"] });
        showToast({
          type: "success",
          message: "Student updated successfully!",
        });
      },
    }
  );
}

export function useDeleteStudent() {
  return useApiMutation<any, { id: string }>(
    (variables) => `/admin/students/${variables.id}`,
    "delete",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin", "students"] });
        showToast({
          type: "success",
          message: "Student deleted successfully!",
        });
      },
    }
  );
}
