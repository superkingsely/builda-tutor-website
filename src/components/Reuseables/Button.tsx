"use client";

import React from "react";
import { Button } from "@heroui/react";
import { cn } from "@/lib/utils";

interface ContinueBtnProps {
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  isDisabled?: boolean;
  continueText?: string;
  resetText?: string;
  onReset?: () => void;
}

export const CustomButton: React.FC<ContinueBtnProps> = ({
  type = "submit",
  isLoading,
  isDisabled,
  continueText = "Proceed",
  onReset,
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
          className={cn(
            "w-full text-white font-semibold py-2 lg:py-4 px-8 text-lg rounded-md cursor-pointer flex items-center justify-center gap-2",
            "bg-primary",
            isLoading && "opacity-50 cursor-not-allowed"
          )}
        >
          {continueText}
        </Button>

      </div>
    </div>
  );
};
