"use client";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";

interface CongratModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
  onViewResult: () => void;
}

export function CongratModal({ isOpen, onClose, onOpenChange, onViewResult }: CongratModalProps) {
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
              Congratulations
            </ModalHeader>
            <ModalBody className="text-center">
              <div className="text-4xl mb-4">🎉</div>
              <p className="text-gray-700">
                Congratulations! You have successfully completed the quiz for this module.
              </p>
            </ModalBody>
            <ModalFooter className="justify-center">
              <Button
                className="bg-orange-500 text-white px-8 py-2 rounded-md font-semibold hover:bg-orange-600"
                onPress={onViewResult}
              >
                View Result
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}