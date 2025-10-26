import React from "react";
import { getIcon } from "@/lib/icons";

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className, size }) => {
  const IconComponent = getIcon(name);

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in registry`);
    return null;
  }

  return <IconComponent className={className} size={size} />;
};
