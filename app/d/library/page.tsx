import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import ScriptureLibrary, { type LibraryTheme } from "@/components/ScriptureLibrary";

const theme: LibraryTheme = {
  primary: "#2A2A2A",
  primaryHover: "#1A1A1A",
  secondary: "#C8A84E",
  bg: "#F5F2ED",
  cardBg: "#F5F2ED",
  text: "#2A2A2A",
  textMuted: "#2A2A2A99",
  chipBg: "#EBE7DF",
  chipActiveBg: "transparent",
  chipActiveText: "#C8A84E",
  tabActiveBorder: "#C8A84E",
  searchBg: "transparent",
  searchBorder: "#2A2A2A20",
  searchFocusBorder: "#C8A84E",
  catalogCtaBg: "#1A1A1A",
  catalogCtaText: "#F5F2ED",
  catalogBtnBg: "#C8A84E",
  catalogBtnText: "#1A1A1A",
  catalogBtnHover: "#D4B85E",
};

export default function LibraryD() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F2ED" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#2A2A2A]/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/d" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={36} height={36} />
            <span
              className="text-base font-bold text-[#2A2A2A]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link
                key={item}
                href={item === "藏經閣" ? "/d/library" : "#"}
                className="text-sm transition-colors cursor-pointer tracking-wide"
                style={{
                  color: item === "藏經閣" ? "#2A2A2A" : "#2A2A2A60",
                  fontWeight: item === "藏經閣" ? 600 : 400,
                }}
              >
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#2A2A2A] text-[#F5F2ED] text-sm rounded hover:bg-[#1A1A1A] transition-colors">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      <ScriptureLibrary
        theme={theme}
        catalogPath="/d/library/catalog"
        variant="d"
      />

      {/* Footer */}
      <footer className="py-16 bg-[#2A2A2A] text-[#F5F2ED]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/logo01.png" alt="Logo" width={32} height={32} />
                <span
                  className="font-bold text-[#C8A84E]"
                  style={{ fontFamily: "var(--font-serif-tc)" }}
                >
                  {content.orgName}
                </span>
              </div>
              <p className="text-xs text-[#F5F2ED]/50 tracking-wider">
                {content.orgNameEn}
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#C8A84E] text-sm tracking-wider">關於我們</h4>
              <ul className="space-y-2 text-xs text-[#F5F2ED]/50">
                <li>願景使命</li><li>譯經事業</li><li>團隊介紹</li><li>譯者招募</li><li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#C8A84E] text-sm tracking-wider">藏經閣</h4>
              <ul className="space-y-2 text-xs text-[#F5F2ED]/50">
                <li>藏經閣首頁</li><li>新譯佛典</li><li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#C8A84E] text-sm tracking-wider">學習資源</h4>
              <ul className="space-y-2 text-xs text-[#F5F2ED]/50">
                <li>智悲教言</li><li>譯者分享</li><li>系列課程</li><li>專題講座</li><li>其他資源</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#F5F2ED]/10 text-xs text-[#F5F2ED]/30 tracking-wider flex justify-between items-center">
            <span>© 2026 {content.orgName} · {content.orgNameEn}</span>
            <span className="space-x-4"><a href="#" className="hover:text-[#C8A84E] transition-colors">版權聲明</a><a href="#" className="hover:text-[#C8A84E] transition-colors">網站地圖</a></span>
          </div>
        </div>
      </footer>

      <VersionSwitcher />
    </div>
  );
}
