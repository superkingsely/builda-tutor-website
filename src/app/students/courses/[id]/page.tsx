"use client";

import { CourseDetailPage, CourseDetailSkeleton } from "@/components";
import { useGetCourseById } from "@/hooks";

export default function Page({ params }: any) {
  const courseId = params._id;

  const { data, isLoading, error } = useGetCourseById(courseId);

  console.log("Data object", data)

  if (isLoading) return <CourseDetailSkeleton />;

  if (error || !data || !data.responseData) {
    return <p className="text-red-500">Failed to load course details</p>;
  }

  return <CourseDetailPage courseDetail={data.responseData} />;
}
