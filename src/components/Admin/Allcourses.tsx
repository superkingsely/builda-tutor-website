"use client";

import React, { useState, useMemo, useEffect } from "react";
import { CourseGrid } from "../Student/CoursesGrid";
import { Filters } from "../Reuseables/Filter";
import { Plus } from "lucide-react";
import { CreateCourse } from "./CreateCourse";
import { useDisclosure } from "@heroui/react";
import { AddButton } from "../Reuseables/AddReuseable";
import { useGetCourses } from "@/hooks";

const AllCoursesAdmin = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 6; // Items per page

  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  // Fetch all courses from API (no backend pagination yet)
  const { data, isLoading, isError } = useGetCourses();

  // Debug: Log the raw API response
  useEffect(() => {
    console.log("=== API Response Debug ===");
    console.log("isLoading:", isLoading);
    console.log("isError:", isError);
    console.log("data:", data);
    console.log("responseData:", data?.responseData);
    console.log("courses array:", data?.responseData?.courses);
    console.log("courses length:", data?.responseData?.courses?.length);
  }, [data, isLoading, isError]);

  // Extract categories from API response and create filter options
  const categoryFilters = useMemo(() => {
    if (!data?.responseData?.categories?.[0]) return [{ label: "All" }];

    const apiCategories = data.responseData.categories[0];
    return [
      { label: "All" },
      ...apiCategories.map((category: string) => ({ label: category }))
    ];
  }, [data]);

  // Filter courses based on selected category
  const filteredCourses = useMemo(() => {
    if (!data?.responseData?.courses) {
      console.log("No courses in responseData");
      return [];
    }

    const allCourses = data.responseData.courses;
    console.log("All courses count:", allCourses.length);

    // If "All" is selected, return all courses
    if (selectedFilter === "All") {
      console.log("Filter: All - returning all courses");
      return allCourses;
    }

    // Otherwise, filter by selected category
    const filtered = allCourses.filter((course) => course.category === selectedFilter);
    console.log(`Filter: ${selectedFilter} - found ${filtered.length} courses`);
    return filtered;
  }, [data, selectedFilter]);

  // Apply pagination to filtered results (client-side)
  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const paginated = filteredCourses.slice(startIndex, endIndex);
    console.log(`Paginated courses (page ${currentPage}):`, paginated.length, "courses");
    return paginated;
  }, [filteredCourses, currentPage, limit]);

  // Calculate total pages based on filtered courses
  const totalPages = Math.ceil(filteredCourses.length / limit);
  console.log("Total pages:", totalPages);

  // Handle filter change
  const handleFilterChange = (filter: string) => {
    console.log("Filter changed to:", filter);
    setSelectedFilter(filter);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    console.log("Page changed to:", page);
    setCurrentPage(page);
    // Optional: Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate counts for display
  const filteredCount = filteredCourses.length;
  const totalCount = data?.responseData?.courses?.length || 0;

  return (
    <>
      <div className="p-4 md:p-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex-1">
            {/* Category Filters */}
            <Filters
              selectedFilter={selectedFilter}
              onFilterChange={handleFilterChange}
              filters={categoryFilters}
              color="#000000"
              showIcons={false}
            />

            {/* Show filtered count when a specific category is selected */}
            {!isLoading && selectedFilter !== "All" && (
              <p className="text-sm text-gray-600 mt-2">
                Showing {filteredCount} of {totalCount} courses
              </p>
            )}
          </div>

          {/* Create Course Button */}
          <AddButton
            label=" Create Course"
            onClick={onOpen}
            icon={<Plus size={14} className="text-primary" />}
            iconWrapperClassName="bg-white w-5 h-5 rounded-xs flex items-center justify-center"
            className="bg-black text-white"
          />
        </div>

        {/* Debug Info - Remove after fixing */}
        {!isLoading && (
          <div className="mb-4 p-4 bg-gray-100 rounded text-xs">
            <p>Debug Info:</p>
            <p>Total Courses: {totalCount}</p>
            <p>Filtered Courses: {filteredCount}</p>
            <p>Paginated Courses: {paginatedCourses.length}</p>
            <p>Current Page: {currentPage}</p>
            <p>Total Pages: {totalPages}</p>
            <p>Selected Filter: {selectedFilter}</p>
          </div>
        )}

        {/* Course Grid with Pagination */}
        <CourseGrid
          courses={paginatedCourses}
          isLoading={isLoading}
          isError={isError}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          paginationColor="black"
          showPagination={true}
        />
      </div>

      {/* Create Course Modal */}
      <CreateCourse
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
      />
    </>
  );
};

export default AllCoursesAdmin;