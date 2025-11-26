// components/IconButton.tsx
import React, { FC, ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  iconSrc: string;
  alt?: string;
}

export const FilterWithIcon: FC<IconButtonProps> = ({ label, iconSrc, alt = "icon", className = "", ...props }) => {
  return (
    <button
      className={`flex items-center justify-center gap-2 text-foreground hover:bg-secondary px-3 py-2 rounded-lg transition-colors ${className}`}
      {...props}
    >
      <span className="text-sm font-medium">{label}</span>
      <img src={iconSrc} alt={alt} />
    </button>
  );
};

