"use client";

import { AlertCircle, RefreshCw, Home, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  type: "404" | "load-failed" | "network";
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

const errorConfig = {
  "404": {
    icon: FileQuestion,
    defaultTitle: "找不到頁面",
    defaultMessage: "抱歉，您所尋找的頁面不存在或已被移動。",
  },
  "load-failed": {
    icon: AlertCircle,
    defaultTitle: "載入失敗",
    defaultMessage: "無法載入經典內容，請檢查網絡連接後重試。",
  },
  "network": {
    icon: AlertCircle,
    defaultTitle: "網絡錯誤",
    defaultMessage: "無法連接到伺服器，請稍後再試。",
  },
};

export const ErrorState = ({ 
  type, 
  title, 
  message, 
  onRetry,
  className 
}: ErrorStateProps) => {
  const config = errorConfig[type];
  const Icon = config.icon;

  return (
    <div 
      className={cn(
        "flex min-h-[60vh] flex-col items-center justify-center px-4 text-center",
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="mb-6 rounded-full bg-muted p-4">
        <Icon 
          className="h-12 w-12 text-muted-foreground" 
          aria-hidden="true"
        />
      </div>
      
      <h1 className="mb-2 font-serif text-2xl font-medium text-foreground">
        {title || config.defaultTitle}
      </h1>
      
      <p className="mb-8 max-w-md text-muted-foreground">
        {message || config.defaultMessage}
      </p>
      
      <div className="flex flex-col gap-3 sm:flex-row">
        {onRetry && (
          <Button 
            onClick={onRetry}
            variant="outline"
            className="min-h-[44px] gap-2"
            aria-label="重新載入"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            重試
          </Button>
        )}
        
        <Button
          asChild
          className="min-h-[44px] gap-2"
        >
          <Link href="/" aria-label="返回首頁">
            <Home className="h-4 w-4" aria-hidden="true" />
            返回首頁
          </Link>
        </Button>
      </div>
    </div>
  );
};
