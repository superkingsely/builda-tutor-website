
import React, { FC, ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: ReactNode;
  iconWrapperClassName?: string;
  className?: string;
}

export const AddButton: FC<IconButtonProps> = ({
  label,
  icon,
  iconWrapperClassName = "",
  className = "",
  ...props
}) => {
  return (
    <button
      className={`flex items-center gap-2 px-6 py-2 rounded-lg cursor-pointer ${className}`}
      {...props}
    >
      {icon && (
        <span className={`flex items-center justify-center ${iconWrapperClassName}`}>
          {icon}
        </span>
      )}
      <span>{label}</span>
    </button>
  );
};


