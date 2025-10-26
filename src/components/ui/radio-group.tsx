import React from "react";
import { cn } from "@/lib/utils";

interface RadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string; badge?: string }>;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  value,
  onChange,
  options,
  className,
}) => {
  return (
    <div className={cn("space-y-3", className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "flex items-center p-3 border rounded-lg cursor-pointer transition-colors",
            "hover:bg-gray-50",
            value === option.value
              ? "border-brand-400 bg-brand-50"
              : "border-gray-200"
          )}
        >
          <input
            type="radio"
            name="radio-group"
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            className="mr-3 text-brand-400 focus:ring-brand-400"
          />
          <span className="text-gray-900 text-sm flex-1">{option.label}</span>
          {option.badge && (
            <span className="ml-auto bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
              {option.badge}
            </span>
          )}
        </label>
      ))}
    </div>
  );
};
