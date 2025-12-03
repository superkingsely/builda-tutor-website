import React from 'react';
import { ArrowLeft, Search, MessageSquare } from 'lucide-react';

export default function CourseDetailSkeleton() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-5 h-5 bg-gray-200 rounded animate-pulse" />
            <div className="w-32 h-6 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex items-center gap-4">
            <div className="w-80 h-10 bg-gray-200 rounded-lg animate-pulse" />
            <div className="w-9 h-9 bg-gray-200 rounded-lg animate-pulse" />
            <div className="w-9 h-9 bg-gray-200 rounded-lg animate-pulse" />
            <div className="w-9 h-9 bg-gray-200 rounded-full animate-pulse" />
            <div className="w-20 h-4 bg-gray-200 rounded animate-pulse" />
          </div>
        </header>

        {/* Video and Content Area */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl">
            {/* Video Player Skeleton */}
            <div className="relative bg-gray-300 rounded-2xl overflow-hidden aspect-video mb-6 animate-pulse">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-gray-400 rounded-full" />
              </div>
            </div>

            {/* Course Info Skeleton */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-gray-200 rounded-full animate-pulse" />
                  <div>
                    <div className="w-32 h-5 bg-gray-200 rounded mb-2 animate-pulse" />
                    <div className="w-28 h-4 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-9 h-9 bg-gray-200 rounded-lg animate-pulse" />
                  <div className="w-9 h-9 bg-gray-200 rounded-lg animate-pulse" />
                </div>
              </div>

              <div className="w-3/4 h-8 bg-gray-200 rounded mb-3 animate-pulse" />
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-200 rounded animate-pulse" />
                <div className="w-full h-4 bg-gray-200 rounded animate-pulse" />
                <div className="w-2/3 h-4 bg-gray-200 rounded animate-pulse" />
              </div>

              {/* Additional Course Info Skeleton */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-16 h-4 bg-gray-200 rounded mx-auto mb-2 animate-pulse" />
                    <div className="w-12 h-5 bg-gray-200 rounded mx-auto animate-pulse" />
                  </div>
                ))}
              </div>

              {/* What You'll Learn Skeleton */}
              <div className="mt-6">
                <div className="w-40 h-6 bg-gray-200 rounded mb-3 animate-pulse" />
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-5 h-5 bg-gray-200 rounded mt-0.5 flex-shrink-0 animate-pulse" />
                      <div className="flex-1 h-4 bg-gray-200 rounded animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements Skeleton */}
              <div className="mt-6">
                <div className="w-32 h-6 bg-gray-200 rounded mb-3 animate-pulse" />
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-gray-200 rounded-full mt-2 animate-pulse" />
                      <div className="flex-1 h-4 bg-gray-200 rounded animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Support Card Skeleton */}
            <div className="mt-6 bg-gray-100 rounded-2xl p-6 flex items-center gap-6 animate-pulse">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gray-200 rounded-full" />
              </div>
              <div className="flex-1">
                <div className="w-32 h-6 bg-gray-200 rounded mb-2" />
                <div className="w-full h-4 bg-gray-200 rounded mb-4" />
                <div className="w-36 h-10 bg-gray-200 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Contents Sidebar Skeleton */}
      <aside className="w-96 bg-white border-l overflow-auto">
        <div className="p-6">
          <div className="w-48 h-7 bg-gray-200 rounded mb-6 animate-pulse" />

          {/* Module Skeletons */}
          {[1, 2, 3].map((moduleIdx) => (
            <div key={moduleIdx} className="mb-4">
              <div className="w-full h-14 bg-gray-200 rounded-xl animate-pulse" />

              {/* Lesson Skeletons (shown for first module) */}
              {moduleIdx === 1 && (
                <div className="mt-2 space-y-2 pl-4">
                  {[1, 2, 3, 4].map((lessonIdx) => (
                    <div key={lessonIdx} className="w-full h-12 bg-gray-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}