"use client"

import React, { useState, useMemo } from 'react';
import { Play, Pause, Volume2, Settings, Maximize, ChevronDown, ChevronUp, Clock, MessageSquare, Share2, Search, ArrowLeft } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CourseDetailItem } from '@/hooks';
import { getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube';
import { useRouter } from 'next/navigation';
import { Checkbox } from '@heroui/react';

interface CourseDetailProps {
  courseDetail: CourseDetailItem;
}

export default function CourseDetailPage({ courseDetail }: CourseDetailProps) {
  const router = useRouter();

  // Initialize with first module expanded and first lesson selected
  const firstModuleId = courseDetail.modules[0]?._id || "";
  const firstLessonId = courseDetail.modules[0]?.lessons[0]?._id || "";

  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [expandedModules, setExpandedModules] = useState<string[]>([firstModuleId]);
  const [currentLesson, setCurrentLesson] = useState<string>(firstLessonId);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(390); // 6:45 in seconds
  const [duration, setDuration] = useState(900); // 15:00 in seconds
  const [volume, setVolume] = useState(75);

  // Get current lesson data
  const getCurrentLessonData = () => {
    for (const module of courseDetail.modules) {
      const lesson = module.lessons.find(l => l._id === currentLesson);
      if (lesson) return lesson;
    }
    return null;
  };

  const currentLessonData = getCurrentLessonData();

  // Get the video embed URL
  const videoEmbedUrl = useMemo(() => {
    if (!currentLessonData?.videoUrl) return null;

    if (isYouTubeUrl(currentLessonData.videoUrl)) {
      const videoId = currentLessonData.videoUrl.split("youtu.be/")[1].split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }

    return currentLessonData.videoUrl;
  }, [currentLessonData]);


  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLessonClick = (lessonId: string) => {
    setCurrentLesson(lessonId);
  };

  const sortedModules = useMemo(
    () => [...courseDetail.modules].sort((a, b) => a.sequenceNum - b.sequenceNum),
    [courseDetail.modules]
  );

  const handleBack = () => {
    router.back();
  };

  const toggleModuleView = (moduleId: string) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };


  const toggleComplete = (moduleId: string) => {
    setCompletedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* video right side */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold text-gray-900">My Course</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MessageSquare size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C10 2 8 2 8 4C8 6 10 6 10 6C10 6 12 6 12 4C12 2 10 2 10 2Z" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 18C13.866 18 17 14.866 17 11C17 7.13401 13.866 4 10 4C6.13401 4 3 7.13401 3 11C3 14.866 6.13401 18 10 18Z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <Avatar className="h-9 w-9">
              <AvatarImage src="/placeholder-avatar.jpg" alt="John Do" />
              <AvatarFallback className="bg-gray-200 text-gray-700">JD</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">John Do</span>
          </div>
        </header>

        {/* Video and Content Area */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl">
            {/* Video Player */}
            <div className="relative bg-gradient-to-br from-purple-900 via-pink-800 to-purple-800 rounded-2xl overflow-hidden aspect-video mb-6">
              {videoEmbedUrl ? (
                <iframe
                  src={videoEmbedUrl}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={currentLessonData?.title || "Course video"}
                />

              ) : (
                <>
                  {/* Decorative Background Elements */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/30 rounded-lg"></div>
                    <div className="absolute top-20 right-20 w-16 h-16 bg-pink-500/30 rounded-lg"></div>
                    <div className="absolute bottom-20 left-40 w-24 h-24 bg-purple-500/30 rounded-lg"></div>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors rounded-full p-6"
                    >
                      {isPlaying ? (
                        <Pause size={40} className="text-white" />
                      ) : (
                        <Play size={40} className="text-white ml-1" />
                      )}
                    </button>
                  </div>

                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-white text-sm font-medium">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                      <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-orange-500 to-orange-400"
                          style={{ width: `${(currentTime / duration) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button className="text-white hover:text-orange-400 transition-colors">
                          <Volume2 size={20} />
                        </button>
                        <button className="text-white hover:text-orange-400 transition-colors">
                          <Settings size={20} />
                        </button>
                      </div>
                      <button className="text-white hover:text-orange-400 transition-colors">
                        <Maximize size={20} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Course Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={courseDetail.instructor} alt={courseDetail.instructor || "Instructor"} />
                    <AvatarFallback className="bg-orange-500 text-white">
                      {courseDetail.instructor?.charAt(0) || "I"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{courseDetail.instructor || "Instructor"}</h3>
                    <p className="text-sm text-gray-500">Course Instructor</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MessageSquare size={20} className="text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Share2 size={20} className="text-gray-600" />
                  </button>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3">{courseDetail.title}</h2>
              <p className="text-gray-600 leading-relaxed">{courseDetail.description}</p>

              {/* Additional Course Info */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Difficulty</p>
                  <p className="font-semibold text-gray-900 capitalize">{courseDetail.difficulty}</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="font-semibold text-gray-900">{courseDetail.duration}</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Rating</p>
                  <p className="font-semibold text-gray-900">{courseDetail.ratings} ⭐</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Reviews</p>
                  <p className="font-semibold text-gray-900">{courseDetail.reviewCount}</p>
                </div>
              </div>

              {/* What You'll Learn */}
              {courseDetail.whatYouWillLearn && courseDetail.whatYouWillLearn.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">What You'll Learn</h3>
                  <ul className="space-y-2">
                    {courseDetail.whatYouWillLearn.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requirements */}
              {courseDetail.requirements && courseDetail.requirements.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {courseDetail.requirements.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-orange-500 mt-1">•</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Contact Support Card */}
            <div className="mt-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 flex items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                  <MessageSquare size={48} className="text-orange-500" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
                <p className="text-gray-600 mb-4">Our support team is here to assist you with any questions.</p>
                <Button
                  className="bg-white hover:bg-gray-50 text-gray-900 font-medium px-6 py-2 rounded-lg shadow-sm"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Contents Sidebar */}
      <aside className="w-96 bg-white border-l overflow-auto">
        <div className="p-6">
          <h1 className="text-lg md:text-xl font-bold text-foreground hidden sm:block mb-2">
            Course Contents
          </h1>

          {sortedModules.map((module) => {
            // Calculate completed lessons count
            const completedCount = module.lessons.filter(l => l.completed).length;
            const totalCount = module.lessons.length;

            return (
              <div key={module._id} className="mb-4">
                <button
                  onClick={() => toggleModule(module._id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${expandedModules.includes(module._id)
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                >
                  <div className="flex items-start text-start">
                    <span className="font-medium text-xs">{module.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs">{completedCount}/{totalCount}</span>
                    {expandedModules.includes(module._id) ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </button>

                {expandedModules.includes(module._id) && module.lessons.length > 0 && (
                  <div className="mt-2 space-y-2 pl-4">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <button
                        key={lesson._id}
                        onClick={() => toggleModuleView(module._id)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${currentLesson === lesson._id
                          ? 'bg-orange-50 border border-orange-200'
                          : 'hover:bg-gray-50'
                          }`}
                      >

                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6  flex items-center justify-center 
                          ${lesson.completed ? 'bg-orange-500' : 'bg-gray-200'
                            }`}>
                            {lesson.completed && (
                              <Checkbox
                                isSelected={completedModules.includes(module._id)}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  toggleComplete(module._id);
                                }}
                                className="border"
                              />
                            )}
                          </div>
                          {lesson.isQuiz ? (
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-orange-500">
                              <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                              <path d="M7 7H13M7 10H13M7 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          ) : (
                            <div className="flex items-center justify-center w-4 h-4 bg-primary rounded-full">
                              <Play size={10} className="text-white" />
                            </div>
                          )}
                          <span className="text-xs text-start font-medium text-gray-900">
                            {lesson.title || `Lesson ${lessonIndex + 1}`}
                          </span>
                        </div>
                        {lesson.duration && (
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock size={14} />
                            <span className="text-xs">{lesson.duration}</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

