import React, { FC } from "react";

interface BlogCardProps {
  image: string;
  date: string;
  author: string;
  title: string;
  description: string;
}

export const BlogCard: FC<BlogCardProps> = ({
  image,
  date,
  author,
  title,
  description,
}) => {
  return (
    <div className="w-full bg-white rounded-lg border border-gray-100 overflow-hidden">
      <div className="p-4 flex gap-3 border-b border-gray-100">
        <div className="flex-shrink-0">
          <img src={image} alt={author} className="w-12 h-12 rounded object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <button className="text-orange-500 text-sm font-medium hover:text-orange-600 mb-1">
            Edit
          </button>
          <p className="text-xs text-gray-600">Posted by {author}</p>
        </div>
        <div className="text-xs text-gray-500 flex-shrink-0">{date}</div>
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-900 mb-2 leading-snug">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};
