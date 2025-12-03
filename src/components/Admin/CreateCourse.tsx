"use client";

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

export function CreateCourse({ isOpen, onClose, onOpenChange }: CreateMentorProps) {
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
            <ModalHeader className="flex flex-col gap-1">Create Course</ModalHeader>
            <ModalBody>
              <p>
                This is a sample modal body. Replace it with your mentor form fields later.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Close
              </Button>
              <Button color="primary" onPress={onClose}>
                Save
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
