"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { CourseGrid } from "./CoursesGrid"
import { CourseItem, useGetCourses } from "@/hooks"
import { CourseCardSkeleton } from "../Reuseables/CourseCardSkeleton"
import { Filters } from "../Reuseables/Filter"

export function CoursesLayout() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 6;



  const { data, isLoading, isError } = useGetCourses()

  const courses: CourseItem[] = data?.responseData?.courses || [];

  const categoryFilters = useMemo(() => {
    if (!data?.responseData?.categories?.[0]) return [{ label: "All" }];

    const apiCategories = data.responseData.categories[0];
    return [
      { label: "All" },
      ...apiCategories.map((category: string) => ({ label: category }))
    ];
  }, [data]);

  const filteredCourses = useMemo(() => {
    if (!data?.responseData?.courses) {
      return [];
    }

    const allCourses = data.responseData.courses;

    // If "All" is selected, return all courses
    if (selectedFilter === "All") {
      return allCourses;
    }

    // Otherwise, filter by the selected category
    const filtered = allCourses.filter((course) => course.category === selectedFilter);
    return filtered;
  }, [data, selectedFilter]);


  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const paginated = filteredCourses.slice(startIndex, endIndex);
    return paginated;
  }, [filteredCourses, currentPage, limit]);


  const totalPages = Math.ceil(filteredCourses.length / limit);

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
    setCurrentPage(1);
  };


  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <CourseCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 font-medium">Failed to load courses.</p>
        <p className="text-sm text-gray-500 mt-2">Please try again later.</p>
      </div>
    );
  }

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
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <Filters
          selectedFilter={selectedFilter}
          onFilterChange={handleFilterChange}
          filters={categoryFilters}
          color="#3B82F6"
        />
        <div className="flex gap-2">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Courses</Button>
          <Button variant="outline" className="text-foreground border-border hover:bg-muted bg-transparent">
            Ongoing
          </Button>
        </div>
      </div>

      <CourseGrid
        courses={paginatedCourses}
        isLoading={isLoading}
        isError={isError}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );

}
