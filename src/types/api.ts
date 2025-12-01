export type UserRole = "student" | "admin" | "parent";

export interface PaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: "asc" | "desc";
}

export interface SearchParams extends PaginationParams {
  search?: string;
  filter?: Record<string, any>;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
  responseMsg?: string;
  responseData?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Student {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  gender: string;
  enrolledCourses: string;
  status: "Active" | "Inactive";
}

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  status: "Published" | "Unpublished";
  students: number;
}
