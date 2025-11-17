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
        <CourseGrid currentPage={currentPage} />
        <Pagination currentPage={currentPage} onPageChange={setCurrentPage} color="black" />
      </div>
      <CreateCourse isOpen={isOpen} onOpenChange={onOpenChange} onClose={onClose} />
    </>
  );
};

export default AllCoursesAdmin;
