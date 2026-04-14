"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface HeroQuoteCarouselProps {
  quotes: ReadonlyArray<{ quote: string; source: string }>;
  interval?: number;
  dotColor?: string;
  dotInactiveColor?: string;
  dotAlign?: "left" | "center";
  quoteClassName?: string;
  quoteStyle?: React.CSSProperties;
  sourceClassName?: string;
  sourcePrefix?: string;
  wrapperClassName?: string;
}

export default function HeroQuoteCarousel({
  quotes,
  interval = 6000,
  dotColor = "bg-white",
  dotInactiveColor = "bg-white/30",
  dotAlign = "left",
  quoteClassName = "",
  quoteStyle,
  sourceClassName = "",
  sourcePrefix = "—— ",
  wrapperClassName = "",
}: HeroQuoteCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isPaused = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!isPaused.current) {
        setCurrentIndex((prev) => (prev + 1) % quotes.length);
      }
    }, interval);
  }, [quotes.length, interval]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    startTimer();
  };

  return (
    <div
      className={wrapperClassName}
      onMouseEnter={() => (isPaused.current = true)}
      onMouseLeave={() => (isPaused.current = false)}
    >
      {/* Quote area */}
      <div className="relative">
        {/* Invisible spacer: grid overlaps all quotes so container = tallest */}
        <div className="invisible grid" aria-hidden="true">
          {quotes.map((q, i) => (
            <div key={i} className="col-start-1 row-start-1">
              <h2 className={quoteClassName} style={quoteStyle}>
                {q.quote}
              </h2>
              <p className={sourceClassName}>
                {sourcePrefix}{q.source}
              </p>
            </div>
          ))}
        </div>

        {/* Visible slides with fade transition */}
        {quotes.map((q, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center transition-opacity duration-700 ease-in-out"
            style={{ opacity: i === currentIndex ? 1 : 0 }}
            aria-hidden={i !== currentIndex}
          >
            <div>
              <h2 className={quoteClassName} style={quoteStyle}>
                {q.quote}
              </h2>
              <p className={sourceClassName}>
                {sourcePrefix}{q.source}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className={`flex items-center gap-2.5 mt-6 ${dotAlign === "center" ? "justify-center" : ""}`}>
        {quotes.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentIndex ? `${dotColor} scale-125` : dotInactiveColor
            }`}
            aria-label={`Quote ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
