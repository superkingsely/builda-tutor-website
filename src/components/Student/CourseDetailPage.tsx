"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Play,
  ChevronDown,
  ChevronUp,
  Share2,
  Check,
  Notebook
} from "lucide-react";
import { getYouTubeVideoId } from "@/lib/youtube";
import { isYouTubeUrl } from "@/lib/youtube";
import { CourseDetailItem, LessonQuiz, QuizApiResponse, useSubmitStudLessonQuiz } from "@/hooks";
import { showToast } from "@/lib";
import { CongratModal } from "./CongratModal";
import { ResultModal } from "./ResultModa";
import { LessonQuizModal } from "./QuizModal";
import { useDisclosure } from "@heroui/react";
import { getCookie } from "cookies-next";
import { apiConfig, buildEndpoint } from "@/lib/api/config";
import { useQueries } from '@tanstack/react-query';
import { apiCall } from "@/lib/api/apiCall";

const SkeletonLoader = () => {
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-5 h-5 bg-gray-200 rounded animate-pulse" />
              <div className="w-32 h-6 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="max-w-5xl">
            <div className="w-full aspect-video bg-gray-200 rounded-2xl mb-6 animate-pulse" />
          </div>
        </div>
      </div>
      <aside className="hidden lg:block w-96 bg-white border-l">
        <div className="p-6 space-y-4">
          <div className="w-48 h-6 bg-gray-200 rounded animate-pulse" />
        </div>
      </aside>
    </div>
  );
};

interface Props {
  courseDetail?: CourseDetailItem | null;
}

export default function CourseDetailPage({ courseDetail = null }: Props) {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [expandedModules, setExpandedModules] = useState<string[]>([]);
  const [currentLesson, setCurrentLesson] = useState("");
  const [videoCompleted, setVideoCompleted] = useState(false);
  const [isIntroVideo, setIsIntroVideo] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentQuiz, setCurrentQuiz] = useState<LessonQuiz | null>(null);

  const { isOpen: isOpenQuiz, onOpen: onOpenQuiz, onOpenChange: onOpenChangeQuiz, onClose: onCloseQuiz } = useDisclosure();
  const { isOpen: isOpenCongrats, onOpen: onOpenCongrats, onOpenChange: onOpenChangeCongrats, onClose: onCloseCongrats } = useDisclosure();
  const { isOpen: isOpenResult, onOpen: onOpenResult, onOpenChange: onOpenChangeResult, onClose: onCloseResult } = useDisclosure();

  const [quizScore, setQuizScore] = useState(0);
  const [quizPassMark, setQuizPassMark] = useState(70);
  const [userAnswers, setUserAnswers] = useState<Record<number, number[]>>({});
  const [activeLessonId, setActiveLessonId] = useState<string>("");

  // Flag to prevent duplicate quiz modal opens
  const quizModalOpenedRef = useRef(false);

  const ytPlayerRef = useRef<YT.Player | null>(null);
  const timeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);


  const submitQuizMutation = useSubmitStudLessonQuiz();

  // Extract all lesson IDs from course detail
  const allLessonIds = useMemo(() => {
    if (!courseDetail?.modules) return [];
    const ids: string[] = [];
    courseDetail.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        if (lesson._id) ids.push(lesson._id);
      });
    });
    return ids;
  }, [courseDetail?.modules]);

  // Fetch quiz data for all lessons using useQueries
  const quizQueries = useQueries({
    queries: allLessonIds.map(lessonId => ({
      queryKey: ['quiz-by-lesson-id', lessonId],
      queryFn: async () => {
        const token = getCookie("auth_token");
        const endpoint = buildEndpoint(apiConfig.endpoints.student.quizByLessonId, lessonId);

        const response = await apiCall<QuizApiResponse>(endpoint, 'GET');


        return response;
      },
      enabled: !!lessonId,
      staleTime: 5 * 60 * 1000, // Cache for 5 minutes
      retry: 1, // Retry once on failure
    })),
  });

  // Create a map of lesson ID to quiz data
  const lessonQuizMap = useMemo(() => {
    const map: Record<string, LessonQuiz | null> = {};

    allLessonIds.forEach((lessonId, index) => {
      const queryResult = quizQueries[index];
      if (queryResult.isSuccess && queryResult.data) {
        const quizArray = queryResult.data?.responseData || [];
        map[lessonId] = quizArray.length > 0 ? quizArray[0] : null;
      } else {
        map[lessonId] = null;
      }
    });

    return map;
  }, [quizQueries, allLessonIds]);


  const isLoadingAnyQuiz = useMemo(() => {
    return quizQueries.some(query => query.isLoading);
  }, [quizQueries]);


  console.log({ courseDetail })

  useEffect(() => {
    if (currentLesson && !isIntroVideo) {
      console.log('🎬 Currently playing lesson ID:', currentLesson);
      console.log('📝 Has quiz:', lessonQuizMap[currentLesson] !== null);
    } else if (isIntroVideo) {
      console.log('🎬 Currently playing intro video');
    }
  }, [currentLesson, isIntroVideo, lessonQuizMap]);

  // Reset the quiz modal flag when the modal closes
  useEffect(() => {
    if (!isOpenQuiz) {
      quizModalOpenedRef.current = false;
    }
  }, [isOpenQuiz]);

  const sortedModules = useMemo(() => {
    if (!courseDetail?.modules) return [];
    const sorted = [...courseDetail.modules].sort((a, b) => a.sequenceNum - b.sequenceNum);
    return sorted.map(module => ({
      ...module,
      lessons: module.lessons.slice().sort((a, b) => a.serialNum - b.serialNum)
    }));
  }, [courseDetail?.modules]);

  useEffect(() => {
    if (courseDetail?.url) {
      setIsIntroVideo(true);
      setCurrentLesson("");
    } else if (sortedModules.length > 0) {
      const firstModule = sortedModules[0];
      const firstLesson = firstModule.lessons[0];
      if (firstLesson?._id) {
        setIsIntroVideo(false);
        setCurrentLesson(firstLesson._id);
        setExpandedModules([firstModule._id]);
      }
    }
  }, []);


  const currentLessonData = useMemo(() => {
    if (isIntroVideo && courseDetail?.url) {
      return {
        lesson: { _id: 'intro', title: courseDetail.title, videoUrl: courseDetail.url, moduleId: 'intro-module' },
        module: { _id: 'intro-module', title: 'Course Introduction', sequenceNum: 0, courseId: courseDetail._id, lessons: [] }
      };
    }
    for (const module of sortedModules) {
      const lesson = module.lessons.find((l) => l._id === currentLesson);
      if (lesson) return { lesson, module };
    }
    return null;
  }, [sortedModules, currentLesson, isIntroVideo, courseDetail]);

  const getNextLesson = () => {
    if (isIntroVideo && sortedModules.length > 0) {
      const firstModule = sortedModules[0];
      if (firstModule.lessons.length > 0) {
        return { lessonId: firstModule.lessons[0]._id, moduleId: firstModule._id, isIntro: false };
      }
    }
    for (let i = 0; i < sortedModules.length; i++) {
      const module = sortedModules[i];
      const lessonIndex = module.lessons.findIndex((l) => l._id === currentLesson);
      if (lessonIndex !== -1) {
        if (lessonIndex < module.lessons.length - 1) {
          return { lessonId: module.lessons[lessonIndex + 1]._id, moduleId: module._id, isIntro: false };
        }
        if (i < sortedModules.length - 1) {
          const nextModule = sortedModules[i + 1];
          if (nextModule.lessons.length > 0) {
            return { lessonId: nextModule.lessons[0]._id, moduleId: nextModule._id, isIntro: false };
          }
        }
      }
    }
    return null;
  };

  const playNextLesson = () => {
    const next = getNextLesson();
    if (next) {
      if (!isIntroVideo && currentLesson) {
        setCompletedLessons(prev => new Set(prev).add(currentLesson));
      }
      setIsIntroVideo(next.isIntro);
      setCurrentLesson(next.lessonId);
      if (!expandedModules.includes(next.moduleId)) {
        setExpandedModules((prev) => [...prev, next.moduleId]);
      }
      setVideoCompleted(false);
      setCurrentTime(0);
      setDuration(0);
      // Reset quiz-related state
      setActiveLessonId("");
      setCurrentQuiz(null);
    } else {
      if (!isIntroVideo && currentLesson) {
        setCompletedLessons(prev => new Set(prev).add(currentLesson));
      }
      showToast({ type: "info", message: "🎉 Congratulations! You've completed all lessons in this course." });
    }
  };

  // Update your handleVideoComplete function to check the prefetched quiz data
  const handleVideoComplete = () => {
    const lesson = currentLessonData?.lesson;
    if (!lesson) return;

    if (isIntroVideo) {
      setTimeout(() => playNextLesson(), 1000);
      return;
    }

    // Check if this lesson has a quiz from our prefetched data
    const hasQuiz = lessonQuizMap[lesson._id];

    if (hasQuiz) {
      console.log('✅ Quiz found for lesson:', lesson._id);
      setCurrentQuiz(hasQuiz);
      setQuizPassMark(hasQuiz.passMark);
      setActiveLessonId(lesson._id);

      // Open quiz modal
      if (!quizModalOpenedRef.current) {
        quizModalOpenedRef.current = true;
        onOpenQuiz();
      }
    } else {
      console.log('❌ No quiz found for lesson:', lesson._id);
      // No quiz, proceed to next lesson
      setTimeout(() => playNextLesson(), 1000);
    }
  };

  const handleViewResult = () => {
    console.log("👁️ Viewing result");
    onCloseCongrats();
    setTimeout(() => onOpenResult(), 100);
  };

  const handleRetakeQuiz = () => {
    console.log("🔄 Retaking quiz");
    onCloseCongrats();
    onCloseResult();
    setUserAnswers({});
    setQuizScore(0);
    quizModalOpenedRef.current = false; // Reset flag
    onOpenQuiz();
  };

  const handleContinueAfterResult = () => {
    console.log("➡️ Continuing to next lesson");
    onCloseResult();
    setCurrentQuiz(null);
    setUserAnswers({});

    // Mark lesson as completed if passed
    if (quizScore >= quizPassMark && !isIntroVideo && currentLesson) {
      setCompletedLessons(prev => new Set(prev).add(currentLesson));
    }

    playNextLesson();
  };


  const calculateQuizScore = (answers: Record<number, number[]>, quiz: LessonQuiz): number => {
    let correctCount = 0;
    const totalQuestions = quiz.questions.length;

    quiz.questions.forEach((question, qIdx) => {
      const userAnswers = answers[qIdx] || [];
      const correctIndices = question.options
        .map((opt, idx) => (opt.isCorrect ? idx : -1))
        .filter(idx => idx !== -1);

      // Check if user's answers match correct answers exactly
      const isCorrect =
        userAnswers.length === correctIndices.length &&
        userAnswers.every(ans => correctIndices.includes(ans));

      if (isCorrect) correctCount++;
    });

    return Math.round((correctCount / totalQuestions) * 100);
  };

  const handleQuizSubmit = (answers: Record<number, number[]>) => {
    if (!currentQuiz || !currentLessonData || !courseDetail || submitQuizMutation.isPending) {
      return;
    }

    const score = calculateQuizScore(answers, currentQuiz);
    setQuizScore(score);
    setUserAnswers(answers);

    // Always close the quiz modal first
    onCloseQuiz();

    // Only submit if user passed
    if (score >= quizPassMark) {
      submitQuizMutation.mutate(
        {
          courseId: courseDetail._id,
          moduleId: currentLessonData.module._id,
          lessonId: currentLessonData.lesson._id,
          quizScore: score,
        },
        {
          onSuccess: (response) => {
            onOpenCongrats();
            setCompletedLessons(prev => new Set(prev).add(currentLesson));
          },
          onError: (error: any) => {
            showToast({
              type: "error",
              message: error.response?.data?.responseMsg || "Failed to submit quiz",
            });
            // Still show congrats modal even if submission fails
            onOpenCongrats();
          },
        }
      );
    } else {
      // Failed - just show congrats modal with failed state
      onOpenCongrats();
    }
  };

  const videoEmbedUrl = useMemo(() => {
    const videoUrl = currentLessonData?.lesson?.videoUrl;
    if (!videoUrl) return null;
    if (isYouTubeUrl(videoUrl)) {
      const videoId = getYouTubeVideoId(videoUrl);
      if (!videoId) return null;
      return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&origin=${typeof window !== 'undefined' ? window.location.origin : ''}`;
    }
    return videoUrl;
  }, [currentLessonData]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.YT) return;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (timeIntervalRef.current) {
      clearInterval(timeIntervalRef.current);
      timeIntervalRef.current = null;
    }
    if (ytPlayerRef.current) {
      try { ytPlayerRef.current.destroy(); } catch (e) { }
      ytPlayerRef.current = null;
    }
    const videoUrl = currentLessonData?.lesson?.videoUrl;
    if (!videoUrl || !isYouTubeUrl(videoUrl)) return;
    const videoId = getYouTubeVideoId(videoUrl);
    if (!videoId) return;

    const initPlayer = () => {
      setTimeout(() => {
        const iframeEl = document.getElementById("youtube-player");
        if (!iframeEl) return;
        try {
          const YT = window.YT;
          const player = new YT.Player("youtube-player", {
            videoId: videoId,
            playerVars: { autoplay: 1, controls: 1, modestbranding: 1 },
            events: {
              onReady: (event: { target: YT.Player }) => {
                setDuration(Math.floor(event.target.getDuration()));
              },
              onStateChange: (event: { data: number; target: YT.Player }) => {
                if (event.data === YT.PlayerState.PLAYING) {
                  if (timeIntervalRef.current) clearInterval(timeIntervalRef.current);
                  timeIntervalRef.current = setInterval(() => {
                    try { setCurrentTime(Math.floor(player.getCurrentTime())); } catch (e) { }
                  }, 1000);
                }
                if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
                  if (timeIntervalRef.current) {
                    clearInterval(timeIntervalRef.current);
                    timeIntervalRef.current = null;
                  }
                }
                if (event.data === YT.PlayerState.ENDED) handleVideoComplete();
              },
            },
          });
          ytPlayerRef.current = player;
        } catch (e) { }
      }, 300);
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const checkYT = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(checkYT);
          initPlayer();
        }
      }, 200);
      return () => clearInterval(checkYT);
    }
    return () => { if (timeIntervalRef.current) clearInterval(timeIntervalRef.current); };
  }, [videoEmbedUrl, currentLesson, isIntroVideo]);

  const handleLessonClick = (lessonId: string, moduleId: string) => {
    setIsIntroVideo(false);
    setCurrentLesson(lessonId);
    if (!expandedModules.includes(moduleId)) {
      setExpandedModules((prev) => [...prev, moduleId]);
    }
    setVideoCompleted(false);
    setCurrentTime(0);
    setDuration(0);
    // Reset quiz state when changing lessons
    setActiveLessonId("");
    setCurrentQuiz(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const SidebarContent = () => (
    <div className="h-full overflow-auto">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Course Contents</h2>
        </div>
        {courseDetail?.url && (
          <div className="mb-4">
            <button
              onClick={() => {
                setIsIntroVideo(true);
                setCurrentLesson("");
                setVideoCompleted(false);
                setCurrentTime(0);
                setDuration(0);
                setActiveLessonId("");
                setCurrentQuiz(null);
              }}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${isIntroVideo ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`}
            >
              <span className="font-medium text-xs sm:text-sm">{courseDetail.title}</span>
              <div className="flex items-center justify-center w-4 h-4 bg-white/20 rounded-full flex-shrink-0">
                <Play size={10} className={isIntroVideo ? "text-white" : "text-orange-500"} />
              </div>
            </button>
          </div>
        )}
        {sortedModules.map((module) => {
          const completedCount = module.lessons.filter((l) => completedLessons.has(l._id)).length;
          const isCurrentModule = !isIntroVideo && module.lessons.some(l => l._id === currentLesson);
          return (
            <div key={module._id} className="mb-4">
              <button
                onClick={() => setExpandedModules((prev) => prev.includes(module._id) ? prev.filter((id) => id !== module._id) : [...prev, module._id])}
                className={`w-full flex items-start justify-between p-3 rounded-xl transition-colors ${isCurrentModule ? "bg-orange-500 text-white" : expandedModules.includes(module._id) ? "bg-orange-100 text-gray-900" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`}
              >
                <span className="font-medium text-xs sm:text-sm">{module.title}</span>
                <div className="flex items-start gap-2">
                  <span className="text-xs">{completedCount}/{module.lessons.length}</span>
                  {expandedModules.includes(module._id) ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>
              {expandedModules.includes(module._id) && (
                <div className="mt-2 space-y-2">
                  {module.lessons.map((lesson, index) => {
                    const isCompleted = completedLessons.has(lesson._id);
                    const isCurrent = !isIntroVideo && currentLesson === lesson._id;

                    const hasQuiz = lessonQuizMap[lesson._id] !== null &&
                      lessonQuizMap[lesson._id] !== undefined;


                    return (
                      <button
                        key={lesson._id}
                        onClick={() => handleLessonClick(lesson._id, module._id)}
                        className={`w-full flex items-start justify-between p-2 rounded-lg transition-colors ${isCurrent
                          ? "bg-orange-50 border-2 border-orange-500"
                          : "hover:bg-gray-50 border-2 border-transparent"
                          }`}
                      >
                        <div className="flex items-start gap-2 sm:gap-3">
                          {/* Completion checkbox */}
                          <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${isCompleted ? "bg-orange-500" : "bg-orange-200"
                            }`}>
                            {isCompleted && <Check size={10} className="text-white" />}
                          </div>

                          {/* Icons column - Play and Notebook stacked */}
                          <div className="flex flex-col gap-1 items-center justify-start flex-shrink-0">
                            <div className="flex items-center justify-center w-4 h-4 bg-orange-500 rounded-full">
                              <Play size={8} className="text-white" />
                            </div>

                            {hasQuiz && (
                              <Notebook size={14} className="text-orange-500 mt-2" />
                            )}
                          </div>

                          {/* Text column - Lesson and Quiz stacked */}
                          <div className="flex flex-col gap-1">
                            <span className="text-xs sm:text-sm font-medium text-gray-900 text-left">
                              {`Lesson ${index + 1}`}
                            </span>

                            {hasQuiz && (
                              <span className="text-xs sm:text-sm font-medium text-gray-900 text-left">
                                Quiz
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (!courseDetail || sortedModules.length === 0) return <SkeletonLoader />;

  return (
    <>
      <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
        <div className="flex-1 flex flex-col overflow-auto">
          <div className="flex-1 overflow-auto">
            <div className="max-w-6xl mx-auto p-3 sm:p-6">
              <div className="relative bg-gradient-to-br from-purple-900 via-pink-800 to-purple-800 rounded-xl sm:rounded-2xl overflow-hidden aspect-video mb-4 sm:mb-6">
                {videoEmbedUrl && currentLessonData?.lesson?.videoUrl && isYouTubeUrl(currentLessonData.lesson.videoUrl) ? (
                  <div key={`${currentLesson}-${isIntroVideo}`} className="absolute inset-0">
                    <iframe id="youtube-player" src={videoEmbedUrl} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title={currentLessonData?.lesson.title || "Course video"} />
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Play size={48} className="mx-auto mb-4" />
                      <p className="text-sm sm:text-lg">No Video Available</p>
                    </div>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 sm:p-4">
                  <div className="flex items-center gap-2 sm:gap-4 mb-1 sm:mb-2">
                    <span className="text-white text-xs sm:text-sm font-medium">{formatTime(currentTime)} / {formatTime(duration)}</span>
                    <div className="flex-1 h-1 sm:h-1.5 bg-white/30 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500" style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:hidden mb-4 px-2">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{currentLessonData?.lesson?.title || "Lesson"}</h3>
                <p className="text-sm text-gray-600">{currentLessonData?.module?.title}</p>
              </div>
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg flex-shrink-0">
                      {courseDetail.instructor?.charAt(0) || "I"}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base text-gray-900">{courseDetail.instructor}</h3>
                      <p className="text-xs sm:text-sm text-gray-500">Course Instructor</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <Share2 size={18} className="text-gray-600" />
                  </button>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">{courseDetail.title}</h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{courseDetail.description}</p>
                <div className="mt-4 sm:mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-500">Difficulty</p>
                    <p className="text-sm sm:text-base font-semibold text-gray-900 capitalize">{courseDetail.difficulty}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-500">Duration</p>
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{courseDetail.duration}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-500">Rating</p>
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{courseDetail.ratings} ⭐</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-500">Reviews</p>
                    <p className="text-sm sm:text-base font-semibold text-gray-900">{courseDetail.reviewCount}</p>
                  </div>
                </div>
                {courseDetail.whatYouWillLearn && courseDetail.whatYouWillLearn.length > 0 && (
                  <div className="mt-4 sm:mt-6">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">What You'll Learn</h3>
                    <ul className="space-y-2">
                      {courseDetail.whatYouWillLearn.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <aside className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l">
          <SidebarContent />
        </aside>
      </div>

      <LessonQuizModal
        isOpen={isOpenQuiz}
        onOpenChange={onOpenChangeQuiz}
        onClose={onCloseQuiz}
        quiz={currentQuiz}
        loadingQuiz={isLoadingAnyQuiz}
        isSubmitting={submitQuizMutation.isPending}
        onSubmit={handleQuizSubmit}
        onOpenCongrats={onOpenCongrats}
        onRetake={handleRetakeQuiz}
        setScore={setQuizScore}
        lessonId={currentLessonData?.lesson?._id || ""}
      />

      <CongratModal
        isOpen={isOpenCongrats}
        onOpenChange={onOpenChangeCongrats}
        onClose={onCloseCongrats}
        score={quizScore}
        passMark={quizPassMark}
        onRetake={handleRetakeQuiz}
        onViewResult={handleViewResult}
      />

      <ResultModal
        isOpen={isOpenResult}
        onOpenChange={onOpenChangeResult}
        onClose={handleContinueAfterResult}
        score={quizScore}
        onRetake={handleRetakeQuiz}
      />
    </>
  );
}