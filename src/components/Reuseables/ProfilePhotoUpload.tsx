"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfilePhotoUploadProps {
  label?: string;
  defaultImage?: string;
  onChange?: (file: File | null) => void;
  size?: number; // diameter in px
}

export const ProfilePhotoUpload: React.FC<ProfilePhotoUploadProps> = ({
  label = "Profile Photo",
  defaultImage,
  onChange,
  size = 80,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(defaultImage || null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onChange?.(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-row items-center justify-center space-x-2">


      <div
        className={cn(
          "relative cursor-pointer rounded-full border border-gray-300 hover:border-black transition-all shadow-sm",
          "flex items-center justify-center bg-gray-50 overflow-hidden"
        )}
        style={{ width: size, height: size }}
        onClick={handleClick}
      >
        {preview ? (
          <Image
            src={preview}
            alt="Profile Photo"
            fill
            className="object-cover rounded-full"
          />
        ) : (

          <div className="flex items-center justify-center h-full w-full bg-gray-100 rounded-full">
            <Camera className="text-gray-400" size={size / 2.5} />
          </div>
        )}

        <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition flex items-center justify-center rounded-full">
          <Camera className="text-white" size={size / 2.5} />
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleImageChange}
      />
      <label className="text-base font-medium text-dark">{label}</label>

    </div>
  );
};
