"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LotusTransitionProps {
  isActive: boolean;
  onComplete: () => void;
  backgroundColor?: string;
  textColor?: string;
}

const OPENING_VERSE = `無上甚深微妙法
百千萬劫難遭遇
我今見聞得受持
願解如來真實義`;

export const LotusTransition = ({ isActive, onComplete, backgroundColor, textColor }: LotusTransitionProps) => {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit" | "done">("enter");

  useEffect(() => {
    if (!isActive) {
      setPhase("enter");
      return;
    }

    // Enter phase - fade in
    const enterTimer = setTimeout(() => {
      setPhase("hold");
    }, 500);

    // Hold phase - display content
    const holdTimer = setTimeout(() => {
      setPhase("exit");
    }, 2500);

    // Exit phase - fade out
    const exitTimer = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
    };
  }, [isActive, onComplete]);

  if (!isActive && phase === "done") return null;

  return (
    <div
      style={{ backgroundColor: backgroundColor || undefined, color: textColor || undefined }}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-700",
        !backgroundColor && "bg-background",
        phase === "enter" && "opacity-0",
        phase === "hold" && "opacity-100",
        phase === "exit" && "opacity-0",
        phase === "done" && "pointer-events-none opacity-0"
      )}
      role="status"
      aria-label="載入經典中"
    >
      {/* Lotus SVG Line Drawing */}
      <div 
        className={cn(
          "mb-8 transition-all duration-700",
          phase === "enter" && "scale-90 opacity-0",
          phase === "hold" && "scale-100 opacity-100",
          phase === "exit" && "scale-110 opacity-0"
        )}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={textColor ? "" : "text-primary"}
          aria-hidden="true"
        >
          {/* Center petal */}
          <path
            d="M60 20C60 20 50 45 50 60C50 75 60 85 60 85C60 85 70 75 70 60C70 45 60 20 60 20Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[draw_1.5s_ease-out_forwards]"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          {/* Left petal */}
          <path
            d="M35 35C35 35 42 55 48 65C54 75 60 85 60 85C60 85 45 75 40 62C35 49 35 35 35 35Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[draw_1.5s_ease-out_0.1s_forwards]"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          {/* Right petal */}
          <path
            d="M85 35C85 35 78 55 72 65C66 75 60 85 60 85C60 85 75 75 80 62C85 49 85 35 85 35Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[draw_1.5s_ease-out_0.2s_forwards]"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          {/* Far left petal */}
          <path
            d="M20 50C20 50 35 58 45 65C55 72 60 85 60 85C60 85 40 78 30 68C20 58 20 50 20 50Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[draw_1.5s_ease-out_0.3s_forwards]"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          {/* Far right petal */}
          <path
            d="M100 50C100 50 85 58 75 65C65 72 60 85 60 85C60 85 80 78 90 68C100 58 100 50 100 50Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[draw_1.5s_ease-out_0.4s_forwards]"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          {/* Base */}
          <path
            d="M50 90C50 90 55 95 60 95C65 95 70 90 70 90"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[draw_1s_ease-out_0.6s_forwards]"
            style={{ strokeDasharray: 100, strokeDashoffset: 100 }}
          />
        </svg>
      </div>

      {/* Opening verse */}
      <div
        className={cn(
          "text-center font-serif transition-all duration-700",
          phase === "enter" && "translate-y-4 opacity-0",
          phase === "hold" && "translate-y-0 opacity-100",
          phase === "exit" && "-translate-y-4 opacity-0"
        )}
      >
        <pre className={cn("whitespace-pre-line text-lg leading-loose tracking-widest md:text-xl", textColor ? "opacity-80" : "text-foreground/80")}>
          {OPENING_VERSE}
        </pre>
      </div>
    </div>
  );
};
