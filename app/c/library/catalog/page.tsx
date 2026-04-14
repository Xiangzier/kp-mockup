import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";

export default function CatalogC() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF7F0" }}>
      <nav className="sticky top-0 z-40 bg-[#FAF7F0]/90 backdrop-blur-md border-b border-[#C8A84E]/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/c" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span className="text-lg font-bold text-[#1A1A1A]" style={{ fontFamily: "var(--font-serif-tc)" }}>
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link key={item} href={item === "藏經閣" ? "/c/library" : "#"} className="text-sm transition-colors cursor-pointer font-medium" style={{ color: item === "藏經閣" ? "#C23B22" : "#1A1A1A70" }}>
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#C23B22] text-white text-sm rounded-lg hover:bg-[#A83020] transition-colors shadow-sm">{content.navCta}</button>
          </div>
        </div>
      </nav>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6" style={{ fontFamily: "var(--font-serif-tc)" }}>
            待譯經典目錄
          </h1>
          <p className="text-lg text-[#1A1A1A]/60 mb-8 max-w-xl mx-auto leading-relaxed">
            此頁面即將上線，敬請期待。
          </p>
          <Link href="/c/library" className="inline-block px-6 py-3 bg-[#C23B22] text-white rounded-lg hover:bg-[#A83020] transition-colors">
            ← 返回藏經閣
          </Link>
        </div>
      </section>

      <VersionSwitcher />
    </div>
  );
}
