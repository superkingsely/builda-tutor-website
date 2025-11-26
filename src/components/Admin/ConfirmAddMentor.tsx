"use client";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { AlertTriangle } from "lucide-react";

interface ConfirmAddMentorProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onOpenChange: () => void;
}

export function ConfirmAddMentor({
  isOpen,
  onClose,
  onConfirm,
  onOpenChange,
}: ConfirmAddMentorProps) {
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      classNames={{
        backdrop: "bg-black/60 backdrop-blur-sm",
        base: "max-w-lg mx-auto rounded-2xl shadow-2xl",
        wrapper: "z-[1000]",
        closeButton:
          "hover:bg-white/5 active:bg-white/10 !right-4 !left-auto cursor-pointer",
        header: "flex items-center justify-start gap-3 px-4 py-3",
      }}
    >
      <ModalContent className="bg-white p-6 rounded-2xl">
        {(onClose) => (
          <>
            <ModalHeader className="!text-start flex text-xl lg:text-2xl font-bold text-black">
              Add Mentor
            </ModalHeader>

            <ModalBody className="flex flex-col items-center text-center gap-4 ">
              <AlertTriangle className="text-yellow-500 w-12 h-12" />

              <p className="font-semibold text-base">
                Are you sure you want to add mentor?
              </p>

              <p className="text-gray-600 text-sm">
                This action can not be reversed, be sure you want to continue
                before you confirm.
              </p>
            </ModalBody>

            <ModalFooter className="flex flex-col gap-3">
              <Button
                className="w-full bg-orange-500 text-white font-semibold rounded-md"
                onPress={onConfirm}
              >
                Confirm
              </Button>

              <Button
                variant="light"
                className="w-full text-orange-500 font-medium border border-orange-500 rounded-md"
                onPress={onClose}
              >
                Cancel
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
