import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import ScriptureLibrary, { type LibraryTheme } from "@/components/ScriptureLibrary";

const theme: LibraryTheme = {
  primary: "#C23B22",
  primaryHover: "#A83020",
  secondary: "#1B2D5A",
  bg: "#FAF7F0",
  cardBg: "#FFFFFF",
  text: "#1A1A1A",
  textMuted: "#1A1A1A80",
  chipBg: "#F0EDE6",
  chipActiveBg: "#C23B22",
  chipActiveText: "#FFFFFF",
  tabActiveBorder: "#C23B22",
  searchBg: "#FFFFFF",
  searchBorder: "#C8A84E30",
  searchFocusBorder: "#C23B22",
  catalogCtaBg: "#1B2D5A",
  catalogCtaText: "#FFFFFF",
  catalogBtnBg: "#C23B22",
  catalogBtnText: "#FFFFFF",
  catalogBtnHover: "#A83020",
};

export default function LibraryC() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF7F0" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-[#FAF7F0]/90 backdrop-blur-md border-b border-[#C8A84E]/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/c" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span
              className="text-lg font-bold text-[#1A1A1A]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link
                key={item}
                href={item === "藏經閣" ? "/c/library" : "#"}
                className="text-sm transition-colors cursor-pointer font-medium"
                style={{
                  color: item === "藏經閣" ? "#C23B22" : "#1A1A1A70",
                  fontWeight: item === "藏經閣" ? 600 : 500,
                }}
              >
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#C23B22] text-white text-sm rounded-lg hover:bg-[#A83020] transition-colors shadow-sm">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      <ScriptureLibrary
        theme={theme}
        catalogPath="/c/library/catalog"
        variant="c"
        heroImage="/library.jpg"
      />

      {/* Footer */}
      <footer className="py-16 bg-[#1B2D5A] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/logo01.png" alt="Logo" width={32} height={32} />
                <span
                  className="font-bold text-[#F0DC5E]"
                  style={{ fontFamily: "var(--font-serif-tc)" }}
                >
                  {content.orgName}
                </span>
              </div>
              <p className="text-sm text-white/50">{content.orgNameEn}</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#F0DC5E]">關於我們</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>願景使命</li><li>譯經事業</li><li>團隊介紹</li><li>譯者招募</li><li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#F0DC5E]">藏經閣</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>藏經閣首頁</li><li>新譯佛典</li><li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#F0DC5E]">學習資源</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>智悲教言</li><li>譯者分享</li><li>系列課程</li><li>專題講座</li><li>其他資源</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-xs text-white/30 flex justify-between items-center">
            <span>© 2026 {content.orgName} · {content.orgNameEn}</span>
            <span className="space-x-4"><a href="#" className="hover:text-[#F0DC5E] transition-colors">版權聲明</a><a href="#" className="hover:text-[#F0DC5E] transition-colors">網站地圖</a></span>
          </div>
        </div>
      </footer>

      <VersionSwitcher />
    </div>
  );
}
