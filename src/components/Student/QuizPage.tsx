'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LessonQuiz, useGetStudentQuiz } from '@/hooks';
import { CongratModal } from './CongratModal';
import { ResultModal } from './ResultModa';
import { useDisclosure } from '@heroui/react';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [score, setScore] = useState(0);

  const { isOpen: isOpenCongrats, onOpen: onOpenCongrats, onOpenChange: onOpenChangeCongrats, onClose: onCloseCongrats } = useDisclosure();
  const { isOpen: isOpenResult, onOpen: onOpenResult, onOpenChange: onOpenChangeResult, onClose: onCloseResult } = useDisclosure();

  const { data, isLoading } = useGetStudentQuiz();
  const quizData: LessonQuiz[] = data?.responseData || [];


  const questions = quizData.flatMap(q => q.questions);

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion]: optionIndex
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correctAnswers = 0;

    questions.forEach((question, index) => {
      const selectedOptionIndex = selectedAnswers[index];
      if (selectedOptionIndex !== undefined) {
        const selectedOption = question.options[selectedOptionIndex];
        if (selectedOption?.isCorrect) {
          correctAnswers++;
        }
      }
    });

    const percentage = Math.round((correctAnswers / questions.length) * 100);
    return percentage;
  };

  const handleSubmit = () => {
    const calculatedScore = calculateScore();
    setScore(calculatedScore);
    onOpenCongrats();
  };

  const handleViewResult = () => {
    onCloseCongrats();
    onOpenResult();
  };

  const handleRetakeTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setScore(0);
    onCloseResult();
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (questions.length === 0) {
    return <div className="flex items-center justify-center min-h-screen">No questions available</div>;
  }

  return (
    <>
      <div className="min-h-screen bg-[#F7F7F7] lg:px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-10 px-2 md:px-0">
          <h2 className="font-semibold text-base md:text-lg">Module 1 Test</h2>
          <h2 className="text-orange-500 text-xl md:text-2xl font-bold">04:12</h2>
          <button className="border border-orange-200 text-orange-500 px-4 py-2 rounded-md text-sm">
            End Test
          </button>
        </div>

        {/* Progress Bar - Orange dashed line */}
        <div className="flex justify-center mb-10">
          <div className="flex gap-3">
            {questions.map((_, i) => (
              <div
                key={i}
                className="w-8 md:w-12 h-2 rounded-full"
                style={{ backgroundColor: i <= currentQuestion ? '#FF7A00' : '#FFD2A8' }}
              ></div>
            ))}
          </div>
        </div>

        {/* Question Number */}
        <h3 className="text-center text-lg font-semibold mb-4">
          Question {currentQuestion + 1}
        </h3>

        {/* Question Box */}
        <div className="bg-white w-[90%] md:w-[60%] mx-auto p-4 md:p-6 rounded-md shadow-sm mb-8">
          <p className="text-gray-700 text-center text-lg">
            {questions[currentQuestion].question}
          </p>
        </div>

        {/* Options */}
        <div className="w-[90%] md:w-[60%] mx-auto mt-4">
          <h4 className="font-semibold mb-3 text-sm">Options</h4>

          <div className="space-y-4">
            {questions[currentQuestion].options.map((option, index) => {
              const isSelected = selectedAnswers[currentQuestion] === index;

              return (
                <label
                  key={index}
                  className="flex items-center gap-4 bg-white px-4 py-3 rounded-md shadow-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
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

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 w-[60%] mx-auto">
          <div className="flex gap-3">
            {/* Previous Button */}
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`w-10 h-10 rounded-md flex items-center justify-center ${currentQuestion === 0
                ? 'bg-gray-200 cursor-not-allowed'
                : 'bg-orange-500 text-white'
                }`}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next Button */}
            {currentQuestion < questions.length - 1 && (
              <button
                onClick={nextQuestion}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className={`w-10 h-10 rounded-md flex items-center justify-center ${selectedAnswers[currentQuestion] === undefined
                  ? 'bg-gray-200 cursor-not-allowed'
                  : 'bg-orange-500 text-white'
                  }`}
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {/* Submit Button */}
          {currentQuestion === questions.length - 1 && (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className={`px-10 py-2 rounded-md text-white text-sm font-semibold ${selectedAnswers[currentQuestion] === undefined
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-orange-500'
                }`}
            >
              Submit
            </button>
          )}
        </div>
      </div>

      {/* <CongratModal
        isOpen={isOpenCongrats}
        onOpenChange={onOpenChangeCongrats}
        onClose={onCloseCongrats}
        onViewResult={handleViewResult}
      /> */}

      <ResultModal
        isOpen={isOpenResult}
        onOpenChange={onOpenChangeResult}
        onClose={onCloseResult}
        score={score}
        onRetake={handleRetakeTest}
      />
    </>
  );
}