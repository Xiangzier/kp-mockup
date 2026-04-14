import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";

export default function CatalogA() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F9F6F2" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-[#F9F6F2]/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/a" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span className="text-lg font-bold text-[#353432]" style={{ fontFamily: "var(--font-serif-tc)" }}>
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link key={item} href={item === "藏經閣" ? "/a/library" : "#"} className="text-sm transition-colors cursor-pointer" style={{ fontFamily: "var(--font-source-sans)", color: item === "藏經閣" ? "#BA5B49" : "#6B7280" }}>
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#BA5B49] text-white text-sm rounded-md hover:bg-[#9A4A3B] transition-colors">{content.navCta}</button>
          </div>
        </div>
      </nav>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#353432] mb-6" style={{ fontFamily: "var(--font-serif-tc)" }}>
            待譯經典目錄
          </h1>
          <p className="text-lg text-[#6B7280] mb-8 max-w-xl mx-auto leading-relaxed">
            此頁面即將上線，敬請期待。
          </p>
          <Link href="/a/library" className="inline-block px-6 py-3 bg-[#BA5B49] text-white rounded-md hover:bg-[#9A4A3B] transition-colors">
            ← 返回藏經閣
          </Link>
        </div>
      </section>

      <VersionSwitcher />
    </div>
  );
}
