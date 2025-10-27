"use client";

import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";

interface CreateMentorProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
}

export function CreateMentor({
  isOpen,
  onOpenChange,
  onClose,
}: CreateMentorProps) {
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
          "order-first ml-2 bg-black text-white hover:bg-gray-800 rounded-md",
        header: "flex items-center justify-start gap-3 px-4 py-3",
      }}
    >
      <ModalContent className="bg-white p-6 rounded-2xl">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-xl font-semibold">
              Create Mentor
            </ModalHeader>
            <ModalBody>
              <p className="text-gray-700">
                This is a sample modal body. Replace it with your mentor form fields later.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="danger"
                variant="light"
                onPress={onClose}
                className="rounded-md"
              >
                Close
              </Button>
              <Button
                color="primary"
                onPress={onClose}
                className="bg-black text-white rounded-md"
              >
                Save
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
