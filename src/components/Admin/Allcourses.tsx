"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { CourseGrid } from "../Student/CoursesGrid";
import { Pagination } from "../Reuseables/Pagination";
import { Filters } from "../Reuseables/Filter";
import { Plus } from "lucide-react";
import { CreateCourse } from "./CreateCourse";
import { useDisclosure } from "@heroui/react";

const filters = [
  { label: "All" },
  { label: "Published" },
  { label: "Unpublished" },
];

const AllCoursesAdmin = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFilter, setSelectedFilter] = useState("All");
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();


  return (
    <>
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <Filters
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
            filters={filters}
            color="#000000"
            showIcons={false}
          />

          <button onClick={onOpen}
            className="bg-black text-white px-6 py-2 rounded-lg flex items-center gap-2 cursor-pointer">
            <span className="text-xl"><Plus /></span>
            Create Course
          </button>
        </div>
        <CourseGrid currentPage={currentPage} />
        <Pagination currentPage={currentPage} onPageChange={setCurrentPage} color="black" />
      </div>
      <CreateCourse isOpen={isOpen} onOpenChange={onOpenChange} onClose={onClose} />
    </>
  );
};

export default AllCoursesAdmin;
