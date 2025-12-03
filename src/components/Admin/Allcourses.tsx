"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { CourseGrid } from "../Student/CoursesGrid";
import { Pagination } from "../Reuseables/Pagination";
import { Filters } from "../Reuseables/Filter";
import { Plus } from "lucide-react";
import { CreateCourse } from "./CreateCourse";
import { useDisclosure } from "@heroui/react";
import { AddButton } from "../Reuseables/AddReuseable";
import { CourseItem, useGetCourses } from "@/hooks";
import { CourseCardSkeleton } from "../Reuseables/CourseCardSkeleton";

const filters = [
  { label: "All" },
  { label: "Published" },
  { label: "Unpublished" },
];

const AllCoursesAdmin = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  const { data, isLoading, isError } = useGetCourses()

  const courses: CourseItem[] = data?.responseData?.courses || [];

  console.log("Al courses", courses);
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

  // Error state - no pagination
  if (isError) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 font-medium">Failed to load courses.</p>
        <p className="text-sm text-gray-500 mt-2">Please try again later.</p>
      </div>
    );
  }

  // No courses found - no pagination
  if (!courses || courses.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-600 font-medium">No courses available</p>
        <p className="text-sm text-gray-500 mt-2">Check back later for new courses.</p>
      </div>
    );
  }


  return (
    <>
      <div className="p-4 md:p-10">
        <div className="flex justify-between items-center mb-6">
          <Filters
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
            filters={filters}
            color="#000000"
            showIcons={false}
          />
          <AddButton
            label=" Create Course"
            onClick={onOpen}
            icon={<Plus size={14} className="text-primary" />}
            iconWrapperClassName="bg-white w-5 h-5 rounded-xs flex items-center justify-center"
            className="bg-black text-white"
          />
        </div>
        <CourseGrid courses={courses} isLoading={isLoading} isError={isError} />
      </div>
      <CreateCourse isOpen={isOpen} onOpenChange={onOpenChange} onClose={onClose} />
    </>
  );
};

export default AllCoursesAdmin;
