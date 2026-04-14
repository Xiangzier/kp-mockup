"use client";

import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface ReaderSkeletonProps {
  className?: string;
}

export const ReaderSkeleton = ({ className }: ReaderSkeletonProps) => {
  return (
    <div className={cn("mx-auto max-w-[700px] px-4 py-8 sm:px-6 md:py-16", className)}>
      {/* Title skeleton */}
      <Skeleton className="mx-auto mb-12 h-8 w-48" />
      
      {/* Subtitle/homage skeleton */}
      <Skeleton className="mx-auto mb-8 h-5 w-64" />
      
      {/* Content paragraphs */}
      <div className="space-y-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="mx-auto h-5 w-full max-w-[90%]" />
            <Skeleton className="mx-auto h-5 w-full max-w-[85%]" />
            <Skeleton className="mx-auto h-5 w-full max-w-[75%]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const ScriptureCardSkeleton = () => {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-4 flex items-start justify-between">
        <div className="space-y-2">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="mb-3 h-4 w-full" />
      <Skeleton className="mb-3 h-4 w-3/4" />
      <div className="flex items-center gap-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  );
};

export const SearchResultSkeleton = () => {
  return (
    <div className="border-b border-border px-4 py-4">
      <div className="mb-2 flex items-center gap-2">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
};

export const TOCSkeleton = () => {
  return (
    <div className="space-y-2 p-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton 
          key={i} 
          className="h-8 w-full" 
          style={{ marginLeft: i % 3 === 0 ? 0 : 16 }}
        />
      ))}
    </div>
  );
};
