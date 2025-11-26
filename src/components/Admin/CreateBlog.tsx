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
import blogImg from "@/assets/images/blog.png";
import { InputField } from "../Form/InputField";
import Image from "next/image";



interface CreateBlogProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
  onSave: () => void;
}

export function CreateBlog({ isOpen, onOpenChange, onClose, onSave }: CreateBlogProps) {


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

            <ModalBody className="space-y-4 flex flex-col">
              <div className="grid grid-cols-3">
                <div className="col-span-1">
                  <Image src={blogImg.src} alt="vercel" width={80} height={80} />
                </div>
                <div className="cols-spans-2 gap-4">
                  <InputField placeholder="Title" />
                  <InputField placeholder="Description" />

                </div>
              </div>
              <InputField placeholder="Blog Detail" />
              <div>

              </div>
            </ModalBody>

            <ModalFooter>

              <Button
                color="primary"
                onPress={onSave}
                className="bg-primary text-white rounded-md"
              >
                Add Blog Post
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
