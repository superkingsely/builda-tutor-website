"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  color: string;
  percentage: number;
  bgColor?: string;
  textColor?: string;
  rotation?: -90 | 90 | 0 | 180;
}

export const AdminStatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  value,
  label,
  color,
  percentage,
  bgColor = "white",
  textColor = "#1f2937",
  rotation = -90,
}) => {

  const getRotationClass = () => {
    switch (rotation) {
      case -90:
        return "-rotate-90";
      case 90:
        return "rotate-90";
      case 180:
        return "rotate-180";
      case 0:
        return "rotate-0";
      default:
        return "-rotate-90";
    }
  };

  const applyOpacity = (color: string, opacity = 0.95) => {
    if (color.startsWith("#")) {
      // Convert hex to hex + alpha
      return `${color}${Math.round(opacity * 255)
        .toString(16)
        .padStart(2, "0")}`;
    }

    if (color.startsWith("rgb")) {
      // Convert rgb → rgba
      return color.replace("rgb", "rgba").replace(")", `, ${opacity})`);
    }

    return color;
  };


  return (
    <div
      className="rounded-lg p-6 shadow-md"
      style={{
        backgroundColor: applyOpacity(bgColor, 0.95),
        borderColor: bgColor,
        borderWidth: 1,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="relative w-16 h-16">
          <svg className={`w-16 h-16 transform ${getRotationClass()}`}>
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="#f3f4f6"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke={color}
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${percentage * 1.76} 176`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold" style={{ color: textColor }}>
            {value}
          </h2>
          <p className="text-sm mt-1" style={{ color: textColor }}>
            {label}
          </p>
        </div>
      </div>
    </div>
  );
};