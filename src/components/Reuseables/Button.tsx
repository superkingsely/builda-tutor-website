"use client";

import React from "react";
import { Button } from "@heroui/react";
import { cn } from "@/lib/utils";

interface ContinueBtnProps {
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  isDisabled?: boolean;
  continueText?: string;
  onClick?: () => void;
}

export const CustomButton: React.FC<ContinueBtnProps> = ({
  type = "submit",
  isLoading = false,
  isDisabled = false,
  continueText = "Proceed",
  onClick,
}) => {
  return (
    <div className="w-full flex items-center justify-center gap-4">
      <div className="w-full">
        <Button
          role="button"
          type={type}
          radius="md"
          size="lg"
          isLoading={isLoading}
          isDisabled={isLoading || isDisabled}
          onPress={onClick}
          className={cn(
            "w-full text-white font-semibold py-2 px-8 text-lg rounded-md cursor-pointer flex items-center justify-center gap-2",
            "bg-primary hover:bg-primary/90",
            (isLoading || isDisabled) && "opacity-50 cursor-not-allowed"
          )}
        >
          {isLoading ? "Loading..." : continueText}
        </Button>
      </div>
    </div>
  );
};