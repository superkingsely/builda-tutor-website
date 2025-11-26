"use client";

import React, { ChangeEvent, ReactElement } from "react";
import { Input } from "@heroui/react";

interface InputFieldProps {
  type?: string;
  id?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  startContent?: string | ReactElement;
  disabled?: boolean;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  type = "text",
  id,
  placeholder,
  value,
  onChange,
  startContent,
  disabled,
  onKeyPress,
  className,
}) => {
  return (
    <Input
      type={type}
      id={id}
      variant="bordered"
      placeholder={placeholder}
      value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange?.(e.target.value)}
      startContent={startContent}
      disabled={disabled}
      onKeyDown={onKeyPress}
      className={className}
      classNames={{
        inputWrapper: [
          "border border-gray-300 rounded-lg text-sm py-2.5 lg:py-3.5 shadow-sm flex-1",
          "focus-within:border-black data-[hover=true]:border-black",
          "data-[disabled=true]:bg-gray-100 data-[disabled=true]:border-gray-300 data-[disabled=true]:opacity-50 data-[disabled=true]:cursor-not-allowed",
        ],
        input: [
          "outline-none border-none focus:ring-0",
          "data-[disabled=true]:text-gray-400 data-[disabled=true]:placeholder-gray-300",
        ],
      }}
    />
  );
};

