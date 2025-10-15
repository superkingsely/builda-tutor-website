"use client";
import React, { useState, ChangeEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@heroui/react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PasswordInputProps {
  PasswordText: string;
  placeholderText: string;
  passwordError: string | null;
  handlePasswordChange: (value: string) => void;
  showForgotPassword?: boolean;
  forgotPasswordLink?: string;
}

const PasswordField: React.FC<PasswordInputProps> = ({
  passwordError,
  handlePasswordChange,
  PasswordText,
  placeholderText,
  showForgotPassword = false,
  forgotPasswordLink,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="flex flex-col space-y-1.5">
      <div className="flex items-center">
        <Label htmlFor={PasswordText}
          className={cn(`text-base text-dark font-normal`,)}>
          {PasswordText} <sup className="text-red-500">*</sup>
        </Label>

        {showForgotPassword && (
          <Link
            href={forgotPasswordLink || "/forgot-password"}
            className="ml-auto inline-block text-sm text-muted-foreground underline"
          >
            Forgot password?
          </Link>
        )}
      </div>

      <Input
        placeholder={placeholderText}
        variant="bordered"
        classNames={{
          inputWrapper: [
            "group-data-[focus=true]:border-black",
            "data-[hover=true]:border-black data-[disabled=true]:data-[hover=true]:border-gray-300",
            "data-[disabled=true]:bg-gray-100",
            "data-[disabled=true]:border-gray-300",
            "data-[disabled=true]:opacity-50",
            "data-[disabled=true]:cursor-not-allowed",
            "rounded-lg border-1 border-gray-300  py-1.5 lg:py-2.5 text-sm shadow-sm"
          ],
          input: [
            "data-[disabled=true]:text-gray-400",
            "data-[disabled=true]:placeholder-gray-300",
            "data-[disabled=true]:cursor-not-allowed"
          ],
        }}
        isInvalid={!!passwordError}
        aria-label={PasswordText}
        errorMessage={passwordError || ""}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handlePasswordChange(e.target.value)
        }
        size="md"
        radius="sm"
        endContent={
          <button
            className="focus:outline-none"
            type="button"
            onClick={toggleVisibility}
          >
            {isVisible ? (
              <EyeOff className="text-xl text-default-400 pointer-events-none" />
            ) : (
              <Eye className="text-xl text-default-400 pointer-events-none" />
            )}
          </button>
        }
        type={isVisible ? "text" : "password"}
        className="w-full py-2 hover:bg-transparent focus:outline-none bg-transparent"
        onKeyDown={(e) => {
          if (e.key === "Enter") e.preventDefault();
        }}
      />
    </div>
  );
};

export default PasswordField;
