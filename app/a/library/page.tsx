import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import ScriptureLibrary, { type LibraryTheme } from "@/components/ScriptureLibrary";

const theme: LibraryTheme = {
  primary: "#BA5B49",
  primaryHover: "#9A4A3B",
  secondary: "#A5C8B0",
  bg: "#F9F6F2",
  cardBg: "#FFFFFF",
  text: "#353432",
  textMuted: "#6B7280",
  chipBg: "#EDEAE4",
  chipActiveBg: "#A5C8B0",
  chipActiveText: "#353432",
  tabActiveBorder: "#BA5B49",
  searchBg: "#FFFFFF",
  searchBorder: "#EDEAE4",
  searchFocusBorder: "#B09B4A",
  catalogCtaBg: "#BA5B49",
  catalogCtaText: "#FFFFFF",
  catalogBtnBg: "#FFFFFF",
  catalogBtnText: "#BA5B49",
  catalogBtnHover: "#EDEAE4",
};

export default function LibraryA() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F9F6F2" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-[#F9F6F2]/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/a" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span
              className="text-lg font-bold text-[#353432]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link
                key={item}
                href={item === "藏經閣" ? "/a/library" : "#"}
                className="text-sm transition-colors cursor-pointer"
                style={{
                  fontFamily: "var(--font-source-sans)",
                  color: item === "藏經閣" ? "#BA5B49" : "#6B7280",
                  fontWeight: item === "藏經閣" ? 600 : 400,
                }}
              >
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#BA5B49] text-white text-sm rounded-md hover:bg-[#9A4A3B] transition-colors">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      <ScriptureLibrary
        theme={theme}
        catalogPath="/a/library/catalog"
        variant="a"
        heroImage="/library.jpg"
      />

      {/* Footer */}
      <footer className="py-16 bg-[#2C2A25] text-[#E8E6E3]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/logo01.png" alt="Logo" width={32} height={32} />
                <span
                  className="font-bold text-[#B09B4A]"
                  style={{ fontFamily: "var(--font-serif-tc)" }}
                >
                  {content.orgName}
                </span>
              </div>
              <p className="text-sm text-[#E8E6E3]/60">{content.orgNameEn}</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#B09B4A]">關於我們</h4>
              <ul className="space-y-2 text-sm text-[#E8E6E3]/70">
                <li>願景使命</li><li>譯經事業</li><li>團隊介紹</li><li>譯者招募</li><li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#B09B4A]">藏經閣</h4>
              <ul className="space-y-2 text-sm text-[#E8E6E3]/70">
                <li>藏經閣首頁</li><li>新譯佛典</li><li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#B09B4A]">學習資源</h4>
              <ul className="space-y-2 text-sm text-[#E8E6E3]/70">
                <li>智悲教言</li><li>譯者分享</li><li>系列課程</li><li>專題講座</li><li>其他資源</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#E8E6E3]/10 text-center text-xs text-[#E8E6E3]/40 flex justify-between items-center">
            <span>© 2026 {content.orgName} · {content.orgNameEn}</span>
            <span className="space-x-4"><a href="#" className="hover:text-[#B09B4A] transition-colors">版權聲明</a><a href="#" className="hover:text-[#B09B4A] transition-colors">網站地圖</a></span>
          </div>
        </div>
      </footer>

      <VersionSwitcher />
    </div>
  );
}
