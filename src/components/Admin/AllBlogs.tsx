"use client"

import { useDisclosure } from '@heroui/react';
import { Filter, Plus } from 'lucide-react';
import React from 'react';
import { CreateBlog } from './CreateBlog';
import descendIcon from "@/assets/icons/Icon.svg"
import filterIcon from "@/assets/icons/filter.svg"
import { FilterWithIcon } from '../Reuseables/FilterWithIcon';
import { AddButton } from '../Reuseables/AddReuseable';
import blogImg from "@/assets/images/blog.png"
import { BlogCard } from '../Reuseables/BlogCard';

const AllBlogs = () => {

  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  const blogs = Array(4).fill({
    image: blogImg.src,
    date: "July 12, 2025",
    author: "Admin",
    title: "Unlocking Tech Skills in Kids: Why Now is the Time",
    description:
      "Discover how early exposure to digital skills builds confidence and prepares kids for a future of opportunities.",
  });

  return (
    <>
      <div className="md:p-4 lg:p-10">

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end mb-6 gap-4">
          <div className="flex items-center gap-4 flex-wrap">

            <button className="flex items-center justify-center gap-2 text-foreground hover:bg-secondary px-3 py-2 rounded-lg transition-colors">
              <span className="text-sm font-medium">Sort by descending:</span>
              <img src={descendIcon.src} alt='descendicon' />
            </button>

            <FilterWithIcon label="Filter:" iconSrc={filterIcon.src} onClick={() => console.log("Filter clicked")} />

            <AddButton
              label="Add Blog"
              onClick={onOpen}
              icon={<Plus size={14} className="text-primary" />}
              iconWrapperClassName="bg-white w-5 h-5 rounded-xs flex items-center justify-center"
              className="bg-primary text-white"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4">
          {blogs.map((blog, idx) => (
            <BlogCard key={idx} {...blog} />
          ))}
        </div>

      </div>
      <CreateBlog
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        onSave={() => {
          onClose();
        }}
      />
    </>
  );
};

export default AllBlogs;