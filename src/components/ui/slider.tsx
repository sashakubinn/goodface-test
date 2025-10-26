import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  marks?: readonly number[];
  className?: string;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  marks = [],
  className,
}) => {
  const [thumbPosition, setThumbPosition] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const percentage = ((value - min) / (max - min)) * 100;

  useEffect(() => {
    const updateThumbPosition = () => {
      if (sliderRef.current) {
        const sliderRect = sliderRef.current.getBoundingClientRect();
        const trackWidth = sliderRect.width;
        const position = (percentage / 100) * trackWidth;
        setThumbPosition(position);
      }
    };

    updateThumbPosition();
    window.addEventListener("resize", updateThumbPosition);
    return () => window.removeEventListener("resize", updateThumbPosition);
  }, [percentage]);

  return (
    <div className={cn("relative", className)}>
      <div ref={sliderRef} className="relative">
        <div
          className="absolute -top-10 whitespace-nowrap pointer-events-none transition-all duration-75"
          style={{
            left: `${thumbPosition}px`,
            transform: "translateX(-50%)",
          }}
        >
          <div className="bg-brand-500 text-white px-3 py-1.5 rounded-lg shadow-lg">
            <span className="text-sm font-semibold">{value} IP</span>
          </div>
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-transparent border-t-brand-400"></div>
          </div>
        </div>

        <input
          ref={inputRef}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider "
          style={{
            background: `linear-gradient(to right, var(--color-brand-400) 0%, var(--color-brand-400) ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`,
          }}
        />
      </div>

      {marks.length > 0 && (
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          {marks.map((mark) => (
            <span key={mark}>{mark}</span>
          ))}
        </div>
      )}
    </div>
  );
};
