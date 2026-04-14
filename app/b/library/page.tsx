import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import ScriptureLibrary, { type LibraryTheme } from "@/components/ScriptureLibrary";

const theme: LibraryTheme = {
  primary: "#00438C",
  primaryHover: "#002F63",
  secondary: "#E8C840",
  bg: "#FFFFFF",
  cardBg: "#FFFFFF",
  text: "#353432",
  textMuted: "#6B7280",
  chipBg: "#F3F4F6",
  chipActiveBg: "#E8C840",
  chipActiveText: "#353432",
  tabActiveBorder: "#E8C840",
  searchBg: "#FFFFFF",
  searchBorder: "#E5E7EB",
  searchFocusBorder: "#E8C840",
  catalogCtaBg: "#00438C",
  catalogCtaText: "#FFFFFF",
  catalogBtnBg: "#E8C840",
  catalogBtnText: "#353432",
  catalogBtnHover: "#D4B535",
};

export default function LibraryB() {
  return (
    <div className="min-h-screen bg-white">
      {/* Gold top stripe */}
      <div className="h-1 bg-[#E8C840]" />

      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/b" className="flex items-center gap-3">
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
                href={item === "藏經閣" ? "/b/library" : "#"}
                className="text-sm transition-colors cursor-pointer font-medium"
                style={{
                  color: item === "藏經閣" ? "#00438C" : "#353432",
                  fontWeight: item === "藏經閣" ? 700 : 500,
                }}
              >
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#00438C] text-white text-sm rounded-full hover:bg-[#002F63] transition-colors">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      <ScriptureLibrary
        theme={theme}
        catalogPath="/b/library/catalog"
        variant="b"
      />

      {/* Footer */}
      <footer className="py-16 bg-[#00438C] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/logo01.png" alt="Logo" width={32} height={32} />
                <span
                  className="font-bold text-[#E8C840]"
                  style={{ fontFamily: "var(--font-serif-tc)" }}
                >
                  {content.orgName}
                </span>
              </div>
              <p className="text-sm text-white/50">{content.orgNameEn}</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#E8C840]">關於我們</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>願景使命</li><li>譯經事業</li><li>團隊介紹</li><li>譯者招募</li><li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#E8C840]">藏經閣</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>藏經閣首頁</li><li>新譯佛典</li><li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#E8C840]">學習資源</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>智悲教言</li><li>譯者分享</li><li>系列課程</li><li>專題講座</li><li>其他資源</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 text-xs text-white/30 flex justify-between items-center">
            <span>© 2026 {content.orgName} · {content.orgNameEn}</span>
            <span className="space-x-4"><a href="#" className="hover:text-[#E8C840] transition-colors">版權聲明</a><a href="#" className="hover:text-[#E8C840] transition-colors">網站地圖</a></span>
          </div>
        </div>
      </footer>

      <VersionSwitcher />
    </div>
  );
}
