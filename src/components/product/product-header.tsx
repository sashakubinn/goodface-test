import React from "react";
import { ArrowLeft, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRODUCT_INFO } from "@/constants";

interface ProductHeaderProps {
  onBack?: () => void;
  className?: string;
}

export const ProductHeader: React.FC<ProductHeaderProps> = ({
  onBack,
  className,
}) => {
  return (
    <div className={className}>
      {onBack && (
        <div className="mb-6">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to all
          </Button>
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-center mb-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            <Server className="w-5 h-5 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {PRODUCT_INFO.name}
          </h1>
        </div>
        <p className="text-gray-600 text-base max-w-3xl">
          {PRODUCT_INFO.description}
        </p>
      </div>
    </div>
  );
};
