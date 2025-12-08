import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LessonQuiz } from "@/hooks";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRetake: () => void;
  onOpenCongrats: () => void;
  onOpenChange?: (open: boolean) => void;
  setScore: (score: number) => void;
  quiz: LessonQuiz | null;
  lessonId: string;
  loadingQuiz?: boolean;
  isSubmitting?: boolean;
  onSubmit: (answers: Record<number, number[]>) => void;
}

export function LessonQuizModal({
  isOpen,
  onClose,
  onRetake,
  onOpenCongrats,
  onOpenChange,
  setScore,
  quiz,
  lessonId,
  loadingQuiz,
  isSubmitting,
  onSubmit
}: QuizModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number[]>>({});
  const [timeLeft, setTimeLeft] = useState(252);

  /** Reset when modal opens or quiz changes */
  useEffect(() => {
    if (!isOpen || !quiz) {
      return;
    }

    // Reset state when quiz opens
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setTimeLeft(252);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, quiz?._id]);

  if (!isOpen || !quiz) return null;

  const questions = quiz.questions || [];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  /** Select answer handler */
  const handleAnswerSelect = (optionIndex: number) => {
    const q = questions[currentQuestion];
    const multiple = q.type === "multiple";

    setSelectedAnswers(prev => {
      const current = prev[currentQuestion] || [];

      if (multiple) {
        return current.includes(optionIndex)
          ? { ...prev, [currentQuestion]: current.filter(i => i !== optionIndex) }
          : { ...prev, [currentQuestion]: [...current, optionIndex] };
      } else {
        return { ...prev, [currentQuestion]: [optionIndex] };
      }
    });
  };

  /** Final submission */
  const handleSubmit = () => {
    const allAnswered = questions.every((_, idx) => selectedAnswers[idx]?.length > 0);

    if (!allAnswered) {
      alert("Please answer all questions before submitting.");
      return;
    }

    // Just call onSubmit - parent component handles score calculation and modal opening
    onSubmit(selectedAnswers);
  };

  const isAnswered = selectedAnswers[currentQuestion]?.length > 0;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#F7F7F7] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
        <div className="p-6 lg:p-10">

          {/* HEADER */}
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-semibold text-lg">Lesson Test</h2>
            <h2 className="text-orange-500 text-2xl font-bold">{formatTime(timeLeft)}</h2>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="border border-orange-200 text-orange-500 px-4 py-2 rounded-md text-sm hover:bg-orange-50 disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "End Test"}
            </button>
          </div>

          {/* PROGRESS BAR */}
          <div className="flex justify-center mb-10">
            <div className="flex gap-3">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className="w-10 md:w-12 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i <= currentQuestion ? "#FF7A00" : "#FFD2A8"
                  }}
                />
              ))}
            </div>
          </div>

          {/* QUESTION NUMBER */}
          <h3 className="text-center text-lg font-semibold mb-4">
            Question {currentQuestion + 1} of {questions.length}
          </h3>

          {/* QUESTION */}
          <div className="bg-white w-full md:w-[80%] lg:w-[70%] mx-auto p-6 rounded-md shadow-sm mb-8">
            <p className="text-gray-700 text-center text-lg">
              {questions[currentQuestion].question}
            </p>
          </div>

          {/* OPTIONS */}
          <div className="w-full md:w-[80%] lg:w-[70%] mx-auto">
            <h4 className="font-semibold mb-3 text-sm">Options</h4>

            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => {
                const selected = selectedAnswers[currentQuestion] || [];
                const isSelected = selected.includes(index);

                return (
                  <label
                    key={index}
                    className={`flex items-center gap-4 bg-white px-4 py-3 rounded-md shadow-sm cursor-pointer transition-all ${isSelected ? "ring-2 ring-orange-500" : "hover:bg-gray-50"
                      }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleAnswerSelect(index)}
                      className="w-4 h-4 accent-orange-500"
                    />
                    <span className="text-sm text-gray-700">
                      <b>({String.fromCharCode(65 + index)})</b> {option.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* NAVIGATION */}
          <div className="flex items-center justify-between mt-10 w-full md:w-[80%] lg:w-[70%] mx-auto">
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentQuestion(prev => prev - 1)}
                disabled={currentQuestion === 0}
                className={`w-10 h-10 rounded-md flex items-center justify-center ${currentQuestion === 0
                  ? "bg-gray-200 cursor-not-allowed"
                  : "bg-orange-500 text-white hover:bg-orange-600"
                  }`}
              >
                <ChevronLeft size={20} />
              </button>

              {currentQuestion < questions.length - 1 && (
                <button
                  onClick={() => setCurrentQuestion(prev => prev + 1)}
                  disabled={!isAnswered}
                  className={`w-10 h-10 rounded-md flex items-center justify-center ${!isAnswered
                    ? "bg-gray-200 cursor-not-allowed"
                    : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {currentQuestion === questions.length - 1 && (
              <button
                onClick={handleSubmit}
                disabled={!isAnswered || isSubmitting}
                className={`px-10 py-2 rounded-md text-white font-semibold ${!isAnswered || isSubmitting
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
                  }`}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}