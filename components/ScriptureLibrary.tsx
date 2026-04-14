"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  scriptures,
  kangyurCollections,
  tengyurCollections,
  type Collection,
  type Scripture,
} from "@/data/scriptures";

export interface LibraryTheme {
  primary: string;
  primaryHover: string;
  secondary: string;
  bg: string;
  cardBg: string;
  text: string;
  textMuted: string;
  chipBg: string;
  chipActiveBg: string;
  chipActiveText: string;
  tabActiveBorder: string;
  searchBg: string;
  searchBorder: string;
  searchFocusBorder: string;
  catalogCtaBg: string;
  catalogCtaText: string;
  catalogBtnBg: string;
  catalogBtnText: string;
  catalogBtnHover: string;
}

export type LibraryVariant = "a" | "b" | "c" | "d";

interface ScriptureLibraryProps {
  theme: LibraryTheme;
  catalogPath: string;
  variant: LibraryVariant;
  /** When provided, renders a hero section with this image path instead of a plain title */
  heroImage?: string;
}

const collections: Collection[] = ["甘珠爾", "丹珠爾"];

export default function ScriptureLibrary({
  theme,
  catalogPath,
  variant,
  heroImage,
}: ScriptureLibraryProps) {
  const [activeCollection, setActiveCollection] =
    useState<Collection>("甘珠爾");
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");

  const subcategories =
    activeCollection === "甘珠爾"
      ? kangyurCollections
      : tengyurCollections;

  const filtered = useMemo(() => {
    return scriptures.filter((s) => {
      if (s.collection !== activeCollection) return false;
      if (activeSubcategory && s.category !== activeSubcategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          s.title.toLowerCase().includes(q) ||
          s.toh.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCollection, activeSubcategory, searchQuery]);

  const handleTabSwitch = (collection: Collection) => {
    setActiveCollection(collection);
    setActiveSubcategory(null);
  };

  const isListVariant = variant === "d";

  return (
    <div>
      {/* Hero or Page Header */}
      {heroImage ? (
        <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
          <Image
            src={heroImage}
            alt="藏經閣"
            fill
            className="object-cover"
            style={{ opacity: 0.33 }}
            priority
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: `${theme.bg}88` }}
          />
          <div className={`${isListVariant ? "max-w-5xl" : "max-w-6xl"} mx-auto px-6 relative z-10 flex items-center`} style={{ minHeight: "280px" }}>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold"
              style={{
                fontFamily: "var(--font-serif-tc)",
                color: theme.text,
              }}
            >
              藏經閣
            </h1>
          </div>
        </section>
      ) : null}

      {/* Search */}
      <section className={heroImage ? "pt-8 pb-4" : "pt-12 pb-8"} style={{ backgroundColor: theme.bg }}>
        <div className={`${isListVariant ? "max-w-5xl" : "max-w-6xl"} mx-auto px-6`}>
          {!heroImage && (
            <h1
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                fontFamily: "var(--font-serif-tc)",
                color: theme.text,
                ...(isListVariant ? { letterSpacing: "0.05em" } : {}),
              }}
            >
              藏經閣
            </h1>
          )}
          {/* Search bar */}
          <div className="relative max-w-xl">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: theme.textMuted }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="搜尋經典名稱或 Toh 編號..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-4 py-3 text-sm outline-none transition-colors ${
                isListVariant ? "rounded-none border-b-2 border-t-0 border-l-0 border-r-0" : "rounded-lg"
              }`}
              style={{
                backgroundColor: theme.searchBg,
                borderColor: theme.searchBorder,
                borderStyle: "solid",
                borderWidth: isListVariant ? "0 0 2px 0" : "1px",
                color: theme.text,
              }}
              onFocus={(e) => {
                if (isListVariant) {
                  e.currentTarget.style.borderBottomColor = theme.searchFocusBorder;
                } else {
                  e.currentTarget.style.borderColor = theme.searchFocusBorder;
                }
              }}
              onBlur={(e) => {
                if (isListVariant) {
                  e.currentTarget.style.borderBottomColor = theme.searchBorder;
                } else {
                  e.currentTarget.style.borderColor = theme.searchBorder;
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section style={{ backgroundColor: theme.bg }}>
        <div className={`${isListVariant ? "max-w-5xl" : "max-w-6xl"} mx-auto px-6`}>
          <div
            className="flex gap-0 border-b"
            style={{ borderColor: `${theme.textMuted}20` }}
          >
            {collections.map((col) => (
              <button
                key={col}
                onClick={() => handleTabSwitch(col)}
                className="px-6 py-3 text-base font-medium transition-colors relative cursor-pointer"
                style={{
                  color:
                    activeCollection === col ? theme.text : theme.textMuted,
                  fontFamily: "var(--font-serif-tc)",
                  ...(isListVariant ? { letterSpacing: "0.1em" } : {}),
                }}
              >
                {col}
                {activeCollection === col && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t"
                    style={{ backgroundColor: theme.tabActiveBorder }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Subcategory Chips */}
      <section className="pt-6 pb-2" style={{ backgroundColor: theme.bg }}>
        <div className={`${isListVariant ? "max-w-5xl" : "max-w-6xl"} mx-auto px-6`}>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSubcategory(null)}
              className={`px-4 py-1.5 text-sm transition-colors cursor-pointer ${
                isListVariant ? "rounded" : "rounded-full"
              }`}
              style={{
                backgroundColor:
                  activeSubcategory === null ? theme.chipActiveBg : theme.chipBg,
                color:
                  activeSubcategory === null
                    ? theme.chipActiveText
                    : theme.textMuted,
                ...(isListVariant && activeSubcategory === null
                  ? { border: `1px solid ${theme.secondary}` }
                  : isListVariant
                  ? { border: "1px solid transparent" }
                  : {}),
              }}
            >
              全部
            </button>
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() =>
                  setActiveSubcategory(activeSubcategory === sub ? null : sub)
                }
                className={`px-4 py-1.5 text-sm transition-colors cursor-pointer ${
                  isListVariant ? "rounded" : "rounded-full"
                }`}
                style={{
                  backgroundColor:
                    activeSubcategory === sub
                      ? theme.chipActiveBg
                      : theme.chipBg,
                  color:
                    activeSubcategory === sub
                      ? theme.chipActiveText
                      : theme.textMuted,
                  ...(isListVariant && activeSubcategory === sub
                    ? { border: `1px solid ${theme.secondary}` }
                    : isListVariant
                    ? { border: "1px solid transparent" }
                    : {}),
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Scripture Cards */}
      <section className="py-12" style={{ backgroundColor: theme.bg }}>
        <div className={`${isListVariant ? "max-w-5xl" : "max-w-6xl"} mx-auto px-6`}>
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg" style={{ color: theme.textMuted }}>
                {searchQuery
                  ? `找不到符合「${searchQuery}」的經典`
                  : "此分類尚無已出版經典"}
              </p>
            </div>
          ) : isListVariant ? (
            <div className="space-y-0 divide-y divide-[#2A2A2A]/10">
              {filtered.map((s) => (
                <CardD key={s.toh} scripture={s} readPath={`/${variant}/library/read`} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((s) => {
                const rp = `/${variant}/library/read`;
                if (variant === "a")
                  return <CardA key={s.toh} scripture={s} readPath={rp} />;
                if (variant === "b")
                  return <CardB key={s.toh} scripture={s} readPath={rp} />;
                return <CardC key={s.toh} scripture={s} readPath={rp} />;
              })}
            </div>
          )}
        </div>
      </section>

      {/* 待譯目錄 CTA */}
      <section
        className="py-16 relative overflow-hidden"
        style={{ backgroundColor: theme.catalogCtaBg }}
      >
        {/* Radial halo for version D */}
        {isListVariant && (
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-[0.1]"
            style={{
              background:
                "radial-gradient(circle, #C8A84E 0%, transparent 70%)",
            }}
          />
        )}
        <div className={`${isListVariant ? "max-w-5xl" : "max-w-6xl"} mx-auto px-6 text-center relative z-10`}>
          <h2
            className="text-2xl md:text-3xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-serif-tc)",
              color: theme.catalogCtaText,
            }}
          >
            待譯經典目錄
          </h2>
          <p
            className="text-base mb-8 max-w-lg mx-auto leading-relaxed"
            style={{ color: `${theme.catalogCtaText}CC` }}
          >
            瀏覽大藏經中尚待翻譯的珍貴經典，了解譯經事業的宏大藍圖。
          </p>
          <Link
            href={catalogPath}
            className={`inline-block px-8 py-3 font-medium transition-colors ${
              isListVariant ? "tracking-wider" : "rounded-lg"
            }`}
            style={{
              backgroundColor: theme.catalogBtnBg,
              color: theme.catalogBtnText,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = theme.catalogBtnHover)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = theme.catalogBtnBg)
            }
          >
            瀏覽待譯目錄
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ── Version A Card: Left-border accent ── */
function CardA({ scripture: s, readPath }: { scripture: Scripture; readPath: string }) {
  return (
    <div className="border-l-4 border-[#B09B4A] pl-6 py-6 bg-white rounded-r-lg hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs px-2.5 py-1 rounded-full bg-[#A5C8B0]/30 text-[#353432] font-medium">
          {s.toh}
        </span>
        <span className="text-xs text-[#6B7280]">{s.category}</span>
      </div>
      <h4
        className="text-xl font-bold mb-2 text-[#353432]"
        style={{ fontFamily: "var(--font-serif-tc)" }}
      >
        {s.title}
      </h4>
      <p className="text-[#6B7280] leading-relaxed text-sm line-clamp-3 mb-4">
        {s.summary}
      </p>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 text-sm rounded-md border border-[#A5C8B0] text-[#A5C8B0] hover:bg-[#A5C8B0]/10 transition-colors cursor-pointer">
          摘要
        </button>
        <Link
          href={readPath}
          className="px-4 py-2 text-sm rounded-md bg-[#BA5B49] text-white hover:bg-[#9A4A3B] transition-colors"
        >
          開始閱讀
        </Link>
      </div>
    </div>
  );
}

/* ── Version B Card: Top-border gold, pill buttons ── */
function CardB({ scripture: s, readPath }: { scripture: Scripture; readPath: string }) {
  return (
    <div
      className="flex flex-col bg-white shadow-sm hover:shadow-md transition-shadow rounded-b-lg p-6 group"
      style={{ borderTop: "3px solid #E8C840" }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs px-2.5 py-1 rounded-full bg-[#E8C840] text-white font-medium">
          {s.toh}
        </span>
        <span className="text-xs text-[#6B7280]">{s.category}</span>
      </div>
      <h4
        className="text-lg font-bold mb-3 text-[#353432]"
        style={{ fontFamily: "var(--font-serif-tc)" }}
      >
        {s.title}
      </h4>
      <p className="text-sm text-[#6B7280] leading-relaxed line-clamp-3 mb-4 flex-1">
        {s.summary}
      </p>
      <div className="flex items-center gap-3 mt-auto pt-2">
        <button className="px-4 py-2 text-sm rounded-full border border-[#E8C840] text-[#E8C840] hover:bg-[#E8C840]/10 transition-colors cursor-pointer">
          摘要
        </button>
        <Link
          href={readPath}
          className="px-4 py-2 text-sm rounded-full bg-[#00438C] text-white hover:bg-[#002F63] transition-colors"
        >
          開始閱讀
        </Link>
      </div>
    </div>
  );
}

/* ── Version C Card: Color top-bar, rounded ── */
function CardC({ scripture: s, readPath }: { scripture: Scripture; readPath: string }) {
  const accent = s.collection === "甘珠爾" ? "#C23B22" : "#1B2D5A";

  return (
    <div className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow bg-white group">
      <div className="h-2" style={{ backgroundColor: accent }} />
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <span
            className="text-xs px-2.5 py-1 rounded-full text-white font-medium"
            style={{ backgroundColor: accent }}
          >
            {s.toh}
          </span>
          <span className="text-xs text-[#1A1A1A]/50">{s.category}</span>
        </div>
        <h4
          className="text-lg font-bold mb-3 text-[#1A1A1A]"
          style={{ fontFamily: "var(--font-serif-tc)" }}
        >
          {s.title}
        </h4>
        <p className="text-sm text-[#1A1A1A]/60 leading-relaxed line-clamp-3 mb-4">
          {s.summary}
        </p>
        <div className="flex items-center gap-3">
          <button
            className="px-4 py-2 text-sm rounded-lg border transition-colors cursor-pointer"
            style={{ borderColor: accent, color: accent }}
          >
            摘要
          </button>
          <Link
            href={readPath}
            className="px-4 py-2 text-sm rounded-lg text-white transition-colors"
            style={{ backgroundColor: accent }}
          >
            開始閱讀
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Version D Card: Minimal list with seal-stamp Toh ── */
function CardD({ scripture: s, readPath }: { scripture: Scripture; readPath: string }) {
  return (
    <div className="py-10 group">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Toh seal stamp */}
        <div className="md:col-span-2 flex md:justify-center">
          <div className="w-16 h-16 border-2 border-[#C8A84E]/50 rounded flex items-center justify-center">
            <div className="text-center">
              <div className="text-[10px] text-[#C8A84E] uppercase tracking-wider font-medium">
                Toh
              </div>
              <div
                className="text-lg font-bold text-[#2A2A2A]/80"
                style={{ fontFamily: "var(--font-serif-tc)" }}
              >
                {s.toh.replace("Toh", "")}
              </div>
            </div>
          </div>
        </div>
        {/* Content */}
        <div className="md:col-span-10">
          <span className="text-xs text-[#C8A84E] tracking-wider font-medium">
            {s.category}
          </span>
          <h4
            className="text-xl font-bold mb-3 text-[#2A2A2A] mt-1 group-hover:text-[#2A2A2A]/80 transition-colors"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            {s.title}
          </h4>
          <p className="text-sm text-[#2A2A2A]/65 leading-relaxed max-w-xl line-clamp-3 mb-4">
            {s.summary}
          </p>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm border-b border-[#C8A84E] text-[#C8A84E] hover:text-[#B0912F] transition-colors cursor-pointer tracking-wider">
              摘要
            </button>
            <Link
              href={readPath}
              className="px-4 py-2 text-sm bg-[#2A2A2A] text-[#F5F2ED] hover:bg-[#1A1A1A] transition-colors tracking-wider"
            >
              開始閱讀
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
