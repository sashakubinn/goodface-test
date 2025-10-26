import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureListProps {
  features: string[];
  className?: string;
}

export const FeatureList: React.FC<FeatureListProps> = ({
  features,
  className,
}) => {
  return (
    <div className={cn("space-y-1", className)}>
      {features.map((feature, index) => (
        <div key={index} className="flex items-center text-xs text-gray-600">
          <Check className="w-3 h-3 text-green-500 mr-2 shrink-0" />
          <span>{feature}</span>
        </div>
      ))}
    </div>
  );
};
