import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ChevronRight } from "lucide-react";
import { NavigationItem, User } from "@/types";
import { NAVIGATION_ITEMS, CURRENT_USER } from "@/constants";
import { cn } from "@/lib/utils";

interface NavigationProps {
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const renderNavigationItem = (item: NavigationItem) => {
    if (item.children) {
      return (
        <div key={item.id} className="pt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
            {item.label}
          </div>
          <div className="space-y-1">
            {item.children.map((child) => (
              <Button
                key={child.id}
                variant={child.isActive ? "purple" : "ghost"}
                size="sm"
                className={cn(
                  "w-full justify-start text-[#1F2A37]",
                  child.isActive && "text-brand-500 bg-brand-50"
                )}
              >
                {child.icon && (
                  <Icon name={child.icon} className="w-4 h-4 mr-2" />
                )}
                {child.badge && (
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                )}
                <span className="flex-1 text-left">{child.label}</span>
              </Button>
            ))}
          </div>
        </div>
      );
    }

    return (
      <Button
        key={item.id}
        variant="ghost"
        size="sm"
        className="w-full justify-between text-gray-700 hover:bg-gray-50"
      >
        <span className="flex items-center flex-1">
          {item.icon && <Icon name={item.icon} className="w-4 h-4 mr-2" />}
          {item.label}
        </span>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </Button>
    );
  };

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-4 py-3">
        <div className="text-lg font-semibold text-gray-900">Logo</div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Icon name="bell" className="w-5 h-5 text-[#384250]" />
            <div className="absolute -top-1 -right-2 bg-brand-400 text-white text-xs rounded-full w-5 h-4 flex items-center justify-center font-medium">
              2
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Icon name="menu2" className="w-6 h-6 text-gray-900" />
          </Button>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={cn(
          "fixed inset-y-0 right-0 lg:static lg:left-0 w-64 bg-white border-gray-200 lg:border-r border-l h-screen flex flex-col z-50 transition-transform duration-300 shrink-0",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "translate-x-full",
          className
        )}
      >
        <div className="px-4 py-2.5 flex justify-between items-center">
          <div className="text-lg font-semibold text-gray-900">Logo</div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Icon name="bell" className="w-5 h-5 text-[#384250]" />
              <div className="absolute -top-1 -right-2 bg-brand-400 text-white text-xs rounded-full w-5 h-4 flex items-center justify-center font-medium">
                2
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsOpen(false)}
            >
              <Icon name="layoutDashboard" className="w-5 h-5 text-gray-900" />
            </Button>
          </div>
        </div>

        <div className="px-4 py-4">
          <Button
            variant="outline"
            size="xs"
            className="w-full flex items-center gap-1 text-black border border-[#D2D6DB] font-bold"
          >
            <Icon name="circlePlus" className="w-4 h-4" /> Buy new proxies
          </Button>
        </div>

        <div className="flex-1 px-4 overflow-y-auto">
          <nav className="space-y-1">
            {NAVIGATION_ITEMS.map(renderNavigationItem)}
          </nav>
        </div>

        <div className="px-4 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900 text-sm">
                {CURRENT_USER.name}
              </div>
              <div className="text-xs text-gray-500">{CURRENT_USER.email}</div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-gray-600"
            >
              <Icon name="dotsVertical" className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
