"use client";

import { CourseCard } from "../Reuseables/CoursesCard";
import { CourseItem } from "@/hooks";
import { CourseCardSkeleton } from "../Reuseables/CourseCardSkeleton";
import { Pagination } from "../Reuseables/Pagination";

interface CourseGridProps {
  courses: CourseItem[];
  isLoading: boolean;
  isError: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  paginationColor?: string;
  showPagination?: boolean;
}

export function CourseGrid({
  courses,
  isLoading,
  isError,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  paginationColor = "black",
  showPagination = true,
}: CourseGridProps) {
  // Loading state - ONLY show skeletons, no pagination
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <CourseCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  // Error state
  if (isError) {
    return <p className="text-center py-10">Failed to load courses.</p>;
  }

  // No courses found
  if (!courses || courses.length === 0) {
    return <p className="text-center py-10">No courses available.</p>;
  }

  // Success state - show courses and pagination
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-6">
        {courses.map((course) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>

      {/* Only show pagination when there are multiple pages */}
      {showPagination && totalPages > 1 && onPageChange && (
        <div className="flex justify-center mt-8">
          <Pagination
            currentPage={currentPage}
            onPageChange={onPageChange}
            totalPages={totalPages}
            color={paginationColor}
          />
        </div>
      )}
    </>
  );
}