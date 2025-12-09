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
import { ConfirmAddMentor } from "./ConfirmAddMentor";
import { AddButton } from "../Reuseables/AddReuseable";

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

  const {
    isOpen: isConfirmOpen,
    onOpen: openConfirm,
    onClose: closeConfirm,
    onOpenChange: onConfirmOpenChange,
  } = useDisclosure();

  return (
    <>
      <div className="p-4 md:p-10">
        <div className="flex md:flex-row flex-col gap-4 md:gap-0 md:justify-between items-center mb-6">
          <Filters
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
            filters={filters}
            color="#000000"
            showIcons={true}
          />
          <AddButton
            label="Create Mentor"
            onClick={onOpen}
            icon={<Plus size={14} className="text-primary" />}
            iconWrapperClassName="bg-white w-5 h-5 rounded-xs flex items-center justify-center"
            className="bg-primary text-white"
          />
        </div>
        <MentorsGrid currentPage={currentPage} />
        {/* <Pagination currentPage={currentPage} onPageChange={setCurrentPage} color="black" /> */}
      </div>

      <CreateMentor
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        onSave={() => {
          onClose();
          openConfirm();
        }}
      />

      <ConfirmAddMentor
        isOpen={isConfirmOpen}
        onOpenChange={onConfirmOpenChange}
        onClose={closeConfirm}
        onConfirm={() => {
          closeConfirm();
        }}
      />


    </>
  );
};

export default AllMentorsAdmin;
