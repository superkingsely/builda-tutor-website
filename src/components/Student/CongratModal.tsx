"use client";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react";

interface CongratModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
  score: number;
  passMark: number;
  onRetake: () => void;
  onViewResult: () => void;
}

export function CongratModal({ isOpen, onClose, onOpenChange, score, passMark, onRetake, onViewResult }: CongratModalProps) {

  if (!isOpen) return null;

  const passed = score >= passMark;


  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      onClose={onClose}
      placement="center"
      classNames={{
        backdrop: "bg-black/60 backdrop-blur-sm",
        base: "max-w-lg mx-auto rounded-2xl shadow-2xl",
        wrapper: "z-[1000]",
        closeButton:
          "!right-4 !left-auto bg-black text-white hover:bg-gray-800 rounded-md cursor-pointer",
        header: "flex items-center justify-start gap-3 px-4 py-3",
      }}
    >
      <ModalContent className="p-4 bg-white max-w-md">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {passed ? "Congratulations! 🎉" : "Keep Trying!"}
              </h2>
            </ModalHeader>
            <ModalBody className="text-center">
              <p className="text-gray-600 mb-4">
                {passed
                  ? "Congratulations! You have successfully completed the quiz for this lesson."
                  : `You need ${passMark}% to pass. Don't give up!`}
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Your Score</p>
                <p className={`text-4xl font-bold ${passed ? "text-green-600" : "text-red-600"}`}>
                  {score}%
                </p>
                <p className="text-sm text-gray-500 mt-1">Pass Mark: {passMark}%</p>

              </div>
            </ModalBody>
            <ModalFooter className="justify-center">
              <div className="space-y-3">
                {passed ? (
                  <button
                    onClick={onViewResult}
                    className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600"
                  >
                    View Result
                  </button>
                ) : (
                  <>
                    <button
                      onClick={onRetake}
                      className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600"
                    >
                      Retake Quiz
                    </button>
                    <button
                      onClick={onClose}
                      className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
                    >
                      Review Lesson
                    </button>
                  </>
                )}
              </div>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}