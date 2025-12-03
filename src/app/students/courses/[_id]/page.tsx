"use client";

import { CourseDetailPage, CourseDetailSkeleton } from "@/components";
import { useGetCourseById } from "@/hooks";
import { use } from "react";

interface PageProps {
  params: Promise<{ _id: string }>;
}

export default function Page({ params }: PageProps) {
  // Use React's use() hook to unwrap the Promise
  const { _id: courseId } = use(params);

  const { data, isLoading, error } = useGetCourseById(courseId);

  console.log("Data object", data);
  console.log("Course ID:", courseId);

  if (isLoading) return <CourseDetailSkeleton />;

  if (error || !data || !data.responseData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500">Failed to load course details</p>
      </div>
    );
  }

  return <CourseDetailPage courseDetail={data.responseData} />;
}
