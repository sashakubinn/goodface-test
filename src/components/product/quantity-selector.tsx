import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BUNDLE_DISCOUNTS, SLIDER_CONFIG } from "@/constants";
import { formatCurrency } from "@/utils";
import { ChevronUp, ChevronDown, Edit3 } from "lucide-react";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  onChange,
  className,
}) => {
  const [isBundleDiscountsOpen, setIsBundleDiscountsOpen] = useState(true);
  const [isSliderOpen, setIsSliderOpen] = useState(false);

  return (
    <Card className={cn("", className)}>
      <CardContent className="flex flex-col gap-3">
        <CardTitle>Select number of IPs</CardTitle>
        <CardDescription className="mb-4">
          Choose the perfect quantity of IPs for your needs effortlessly.
        </CardDescription>

        <div className={cn("", isSliderOpen ? "mb-8" : "mb-0")}>
          <Button
            variant="ghost"
            onClick={() => setIsBundleDiscountsOpen(!isBundleDiscountsOpen)}
            className="flex items-center text-sm font-medium text-gray-700 mb-3 hover:text-gray-900 transition-colors px-0"
          >
            Bundle discounts
            {isBundleDiscountsOpen ? (
              <ChevronUp className="w-4 h-4 ml-1" />
            ) : (
              <ChevronDown className="w-4 h-4 ml-1" />
            )}
          </Button>

          {isBundleDiscountsOpen && (
            <Table className="border border-[#E5E7EB]">
              <TableHeader className="bg-[#F3F4F6] ">
                <TableRow>
                  <TableHead className="text-gray-600  font-medium">
                    IPs
                  </TableHead>
                  {BUNDLE_DISCOUNTS.map((discount, index) => (
                    <TableHead
                      key={index}
                      className="text-gray-600 font-medium"
                    >
                      {discount.range}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="text-gray-600 font-medium">
                    Price per IP
                  </TableCell>
                  {BUNDLE_DISCOUNTS.map((discount, index) => (
                    <TableCell
                      key={index}
                      className="text-gray-900 font-medium"
                    >
                      {formatCurrency(discount.pricePerIP)}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          )}
        </div>
        {!isSliderOpen && (
          <Input
            value={value}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="w-full text-black"
          />
        )}
        {isSliderOpen && (
          <div className="mb-6">
            <Slider
              value={value}
              onChange={onChange}
              min={SLIDER_CONFIG.min}
              max={SLIDER_CONFIG.max}
              step={SLIDER_CONFIG.step}
              marks={SLIDER_CONFIG.marks}
            />
          </div>
        )}
        {!isSliderOpen && (
          <Button
            variant="ghost"
            className="bg-white border border-[#D2D6DB] text-brand-500 w-fit"
            onClick={() => setIsSliderOpen(!isSliderOpen)}
          >
            Select from the range
          </Button>
        )}

        {isSliderOpen && (
          <Button
            variant="secondary"
            size="sm"
            className="text-[#5547EB] py-1.5 px-4 flex items-center border border-[#D2D6DB] w-fit"
            onClick={() => setIsSliderOpen(!isSliderOpen)}
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Enter a custom quantity
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
