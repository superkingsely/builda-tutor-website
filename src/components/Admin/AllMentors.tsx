"use client";

import React, { useState } from "react";
import { Pagination } from "../Reuseables/Pagination";
import { Filters } from "../Reuseables/Filter";
import { MentorsGrid } from "./MentorsGrid";
import { Plus } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import { CreateMentor } from "./CreateMentor";

import designIcon from "@/assets/icons/design-icon.svg"
import frontendIcon from "@/assets/icons/frontend-icon.svg"
import backendIcon from "@/assets/icons/backend-icon.svg"
import aiIcon from "@/assets/icons/ai-icon.svg"

const filters = [
  { label: "All" },
  { label: "Design", icon: designIcon },
  { label: "Front-end", icon: frontendIcon },
  { label: "Back-end", icon: backendIcon },
  { label: "Artificial Intelligence", icon: aiIcon },
]

const AllMentorsAdmin = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFilter, setSelectedFilter] = useState("All");
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();



  return (
    <>
      <div className="p-4 md:p-8">
        <div className="flex md:flex-row flex-col gap-4 md:gap-0 md:justify-between items-center mb-6">
          <Filters
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
            filters={filters}
            color="#000000"
            showIcons={true}
          />

          <button onClick={onOpen}
            className="bg-black text-white px-6 py-2 rounded-lg flex items-center gap-2 cursor-pointer">
            <span className="text-xl"><Plus /></span>
            Create Mentor
          </button>
        </div>
        <MentorsGrid currentPage={currentPage} />
        <Pagination currentPage={currentPage} onPageChange={setCurrentPage} color="black" />
      </div>

      <CreateMentor isOpen={isOpen} onOpenChange={onOpenChange} onClose={onClose} />


    </>
  );
};

export default AllMentorsAdmin;
