"use client";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import celebration from "@/assets/images/celebration.png";

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
  score: number;
  onRetake: () => void;
}

export function ResultModal({ isOpen, onClose, onOpenChange, score, onRetake }: ResultModalProps) {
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
          "!right-4 !left-auto  bg-black text-white hover:bg-gray-800 rounded-md cursor-pointer",
        header: "flex items-center justify-start gap-3 px-4 py-3",
      }}
    >
      <ModalContent className="p-6 bg-white max-w-md">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-center text-xl font-semibold">
              Your Score
            </ModalHeader>
            <ModalBody className="text-center flex flex-col items-center">
              <div className="mb-4">
                <img src={celebration.src} alt="celebration icon" className="w-24 h-24 mx-auto" />
              </div>


              <div className="relative w-32 h-32 mb-4">
                <svg className="w-full h-full transform -rotate-90">

                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#FFE5D0"
                    strokeWidth="12"
                    fill="none"
                  />

                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#FF7A00"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${(score / 100) * 351.86} 351.86`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-orange-500">{score}%</span>
                </div>
              </div>

              <p className="text-gray-600 text-sm px-4">
                {score >= 70
                  ? "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Great job on passing the quiz!"
                  : "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Keep practicing to improve your score!"}
              </p>
            </ModalBody>
            <ModalFooter className="justify-center">
              <Button
                className="bg-orange-500 text-white px-8 py-2 rounded-md font-semibold hover:bg-orange-600"
                onPress={onRetake}
              >
                Retake Test
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}