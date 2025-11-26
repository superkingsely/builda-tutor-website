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
import { FormField } from "../Form";
import { createSchema, useField } from "@/lib";
import { Upload } from "lucide-react";

// Sample schema
export const NameSchema = createSchema(
  (value) => value.length >= 4,
  "Field must be at least 4 characters"
);


interface CreateMentorProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
  onSave: () => void;
}

export function CreateMentor({ isOpen, onOpenChange, onClose, onSave }: CreateMentorProps) {

  const {
    value: fullName,
    error: fullNameError,
    handleChange: handleFullNameChange,
  } = useField("", NameSchema);

  const {
    value: role,
    error: roleError,
    handleChange: handleRoleChange,
  } = useField("", NameSchema);

  const {
    value: experience,
    error: experienceError,
    handleChange: handleExperienceChange,
  } = useField("", NameSchema);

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
          "hover:bg-white/5 active:bg-white/10 !right-4 !left-auto cursor-pointer",
        header: "flex items-center justify-start gap-3 px-4 py-3",
      }}
    >
      <ModalContent className="bg-white p-6 rounded-2xl">
        {(onClose) => (
          <>

            <ModalHeader className="!text-start flex text-xl lg:text-2xl font-bold text-black">
              Create Mentor
            </ModalHeader>

            <ModalBody className="space-y-4">
              <label className="border rounded-lg h-14 flex items-center justify-between px-4 text-gray-500 cursor-pointer">
                Upload Image
                <div className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md">
                  <Upload size={18} /> Upload
                </div>
                <input type="file" className="hidden" />
              </label>

              <FormField
                //label="Full Name"
                id="fullName"
                type="text"
                htmlFor="fullName"
                placeholder="Full Name"
                value={fullName}
                onChange={handleFullNameChange}
                isInvalid={!!fullNameError}
                errorMessage={fullNameError}
                reqValue="*"
              />

              <FormField
                // label="Role"
                id="role"
                type="text"
                htmlFor="role"
                placeholder="Role"
                value={role}
                onChange={handleRoleChange}
                isInvalid={!!roleError}
                errorMessage={roleError}
                reqValue="*"
              />

              <FormField
                //label="Years of Experience"
                id="experience"
                type="text"
                htmlFor="experience"
                placeholder="Experience"
                value={experience}
                onChange={handleExperienceChange}
                isInvalid={!!experienceError}
                errorMessage={experienceError}
                reqValue="*"
              />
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
                onPress={onSave}
                className="bg-primary text-white rounded-md"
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
