"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { type BackgroundMode } from "@/components/reader/ReaderSettings";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface TOCItem {
  id: string;
  title: string;
  segment: number;
}

interface ReaderSidebarProps {
  isOpen: boolean;
  items: TOCItem[];
  activeId?: string;
  backgroundMode?: BackgroundMode;
  onItemClick?: (item: TOCItem) => void;
  onToggle?: () => void;
}

const getBackgroundStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        background: "bg-[#F5F1E8]",
        border: "border-[#E5DFD3]",
        text: "text-[#5C4B37]",
        muted: "text-[#8B7355]",
        hover: "hover:bg-[#EDE8DC] active:bg-[#E5DFD3]",
        active: "bg-[#F6DB3C]/30",
      };
    case "dark":
      return {
        background: "bg-[#1A1A1A]",
        border: "border-[#333]",
        text: "text-[#E5E5E5]",
        muted: "text-[#999]",
        hover: "hover:bg-[#252525] active:bg-[#333]",
        active: "bg-[#F6DB3C]/20",
      };
    default:
      return {
        background: "bg-white",
        border: "border-[#E5E5E5]",
        text: "text-[#353432]",
        muted: "text-[#666]",
        hover: "hover:bg-[#F5F5F5] active:bg-[#EBEBEB]",
        active: "bg-[#F6DB3C]/30",
      };
  }
};

// Mobile TOC using Sheet
function MobileTOC({ 
  isOpen, 
  items, 
  activeId, 
  backgroundMode = "white",
  onItemClick, 
  onToggle 
}: ReaderSidebarProps) {
  const styles = getBackgroundStyles(backgroundMode);

  return (
    <Sheet open={isOpen} onOpenChange={onToggle}>
      <SheetContent 
        side="left" 
        className={cn("w-full sm:w-[300px] p-0", styles.background)}
      >
        <SheetHeader className={cn("px-4 py-4 border-b", styles.border)}>
          <SheetTitle className={cn("text-lg", styles.text)}>目錄</SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto p-3">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick?.(item)}
                  className={cn(
                    "w-full text-left px-4 py-4 text-base rounded-lg transition-all duration-200 min-h-[48px]",
                    activeId === item.id
                      ? cn(styles.active, styles.text, "font-medium")
                      : cn(styles.muted, styles.hover)
                  )}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

// Desktop TOC sidebar
function DesktopTOC({ 
  isOpen, 
  items, 
  activeId, 
  backgroundMode = "white",
  onItemClick, 
  onToggle 
}: ReaderSidebarProps) {
  const styles = getBackgroundStyles(backgroundMode);

  return (
    <aside
      className={cn(
        "fixed left-0 top-14 h-[calc(100vh-3.5rem)] border-r transition-all duration-300 ease-in-out z-40",
        styles.background,
        styles.border,
        isOpen ? "w-[250px]" : "w-0"
      )}
    >

      {/* Expanded state */}
      <div 
        className={cn(
          "w-[250px] h-full flex flex-col transition-opacity duration-200",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className={cn("flex items-center justify-between px-4 py-3 border-b", styles.border)}>
          <h2 className={cn("text-sm font-medium", styles.text)}>
            目錄
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className={cn("h-10 w-10", styles.muted, "hover:opacity-100")}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">收起目錄</span>
          </Button>
        </div>

        {/* TOC Items */}
        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick?.(item)}
                  className={cn(
                    "w-full text-left px-3 py-3 text-sm rounded-md transition-all duration-200 min-h-[44px]",
                    activeId === item.id
                      ? cn(styles.active, styles.text, "font-medium")
                      : cn(styles.muted, styles.hover)
                  )}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export function ReaderSidebar(props: ReaderSidebarProps) {
  return (
    <>
      {/* Mobile: Sheet-based TOC */}
      <div className="md:hidden">
        <MobileTOC {...props} />
      </div>
      
      {/* Desktop: Fixed sidebar */}
      <div className="hidden md:block">
        <DesktopTOC {...props} />
      </div>
    </>
  );
}