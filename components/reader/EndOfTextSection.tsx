"use client";

import Link from "next/link";
import { ExternalLink, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  scriptures,
  getDisplayTitle,
  type Scripture,
} from "@/data/reader-scriptures";
import { textConnections } from "@/data/connections";
import { getRelatedResources } from "@/data/relatedResources";
import { cn } from "@/lib/utils";
import type { BackgroundMode } from "@/components/reader/ReaderSettings";

interface EndOfTextSectionProps {
  scripture: Scripture;
  backgroundMode: BackgroundMode;
  versionPath?: string;
}

const getLinkColor = (mode: BackgroundMode) => {
  switch (mode) {
    case "dark":
      return "text-[#6BA3D6]";
    default:
      return "text-[#00438C]";
  }
};

const getMutedColor = (mode: BackgroundMode) => {
  switch (mode) {
    case "dark":
      return "text-[#999]";
    case "sepia":
      return "text-[#8B7355]";
    default:
      return "text-[#999]";
  }
};

const getDividerColor = (mode: BackgroundMode) => {
  switch (mode) {
    case "dark":
      return "border-[#333]";
    case "sepia":
      return "border-[#E5DFD3]";
    default:
      return "border-[#E5E5E5]";
  }
};

const typeLabels: Record<string, string> = {
  event: "活動",
  article: "文章",
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function SubSection({
  title,
  backgroundMode,
  children,
}: {
  title: string;
  backgroundMode: BackgroundMode;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("pt-6 mt-6 border-t", getDividerColor(backgroundMode))}>
      <h3
        className={cn(
          "text-sm font-medium tracking-wide mb-4",
          getMutedColor(backgroundMode)
        )}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

export function EndOfTextSection({
  scripture,
  backgroundMode,
  versionPath = "",
}: EndOfTextSectionProps) {
  const { connectedTexts, id } = scripture;
  const resources = getRelatedResources(id);

  const relatedScriptureIds = textConnections
    .filter((c) => c.sourceId === id || c.targetId === id)
    .map((c) => (c.sourceId === id ? c.targetId : c.sourceId))
    .filter((rid) => rid !== id && scriptures[rid]);

  const uniqueRelatedIds = [...new Set(relatedScriptureIds)];

  const hasConnectedTexts =
    connectedTexts?.eighty_four_thousand ||
    (connectedTexts?.cbeta && connectedTexts.cbeta.length > 0);
  const hasResources = resources.length > 0;
  const hasRelated = uniqueRelatedIds.length > 0;

  const linkColor = getLinkColor(backgroundMode);

  return (
    <section className="mt-16">
      {/* Related Scriptures */}
      {hasRelated && (
        <SubSection title="相關經典" backgroundMode={backgroundMode}>
          <div className="flex flex-wrap gap-3">
            {uniqueRelatedIds.map((rid) => {
              const s = scriptures[rid];
              return (
                <Link
                  key={rid}
                  href={`${versionPath}/library/read`}
                  className={cn(
                    "inline-block rounded-lg border px-4 py-3 text-sm transition-colors hover:bg-current/5",
                    getDividerColor(backgroundMode)
                  )}
                >
                  <div className="font-medium">{getDisplayTitle(s)}</div>
                  <div
                    className={cn(
                      "text-xs mt-0.5",
                      getMutedColor(backgroundMode)
                    )}
                  >
                    {s.tohoku}
                  </div>
                </Link>
              );
            })}
          </div>
        </SubSection>
      )}

      {/* Related Resources */}
      {hasResources && (
        <SubSection title="相關資源" backgroundMode={backgroundMode}>
          <ul className="space-y-2.5">
            {resources.map((resource) => (
              <li key={resource.url}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1 text-sm hover:underline",
                    linkColor
                  )}
                >
                  <span>{resource.title}</span>
                  <span
                    className={cn(
                      "text-xs",
                      getMutedColor(backgroundMode)
                    )}
                  >
                    ({typeLabels[resource.type]}
                    {resource.type === "event" &&
                      resource.date &&
                      ` · ${formatDate(resource.date)}`}
                    )
                  </span>
                  <ExternalLink className="h-3 w-3 flex-shrink-0 opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        </SubSection>
      )}

      {/* Connected Texts */}
      {hasConnectedTexts && (
        <SubSection title="相關譯本" backgroundMode={backgroundMode}>
          <ul className="space-y-2.5">
            {connectedTexts!.eighty_four_thousand && (
              <li>
                <a
                  href={connectedTexts!.eighty_four_thousand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 text-sm hover:underline",
                    linkColor
                  )}
                >
                  <span>
                    84000 英譯：
                    {connectedTexts!.eighty_four_thousand.title_en}
                  </span>
                  <ExternalLink className="h-3 w-3 flex-shrink-0 opacity-60" />
                </a>
              </li>
            )}
            {connectedTexts!.cbeta?.map((item) => (
              <li key={item.t_number}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 text-sm hover:underline",
                    linkColor
                  )}
                >
                  <span>
                    CBETA {item.t_number}（{item.translator} 譯）
                  </span>
                  <ExternalLink className="h-3 w-3 flex-shrink-0 opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        </SubSection>
      )}

      {/* Navigation buttons */}
      <div className="flex justify-center mt-12 pb-8">
        <Button
          variant="ghost"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="gap-1.5"
        >
          <RotateCcw className="h-4 w-4" />
          重新閱讀
        </Button>
      </div>
    </section>
  );
}
