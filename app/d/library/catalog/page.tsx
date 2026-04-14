import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";

export default function CatalogD() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F2ED" }}>
      <nav className="sticky top-0 z-40 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#2A2A2A]/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/d" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={36} height={36} />
            <span className="text-base font-bold text-[#2A2A2A]" style={{ fontFamily: "var(--font-serif-tc)" }}>
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link key={item} href={item === "藏經閣" ? "/d/library" : "#"} className="text-sm transition-colors cursor-pointer tracking-wide" style={{ color: item === "藏經閣" ? "#2A2A2A" : "#2A2A2A60" }}>
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#2A2A2A] text-[#F5F2ED] text-sm rounded hover:bg-[#1A1A1A] transition-colors">{content.navCta}</button>
          </div>
        </div>
      </nav>

      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#2A2A2A] mb-6" style={{ fontFamily: "var(--font-serif-tc)" }}>
            待譯經典目錄
          </h1>
          <p className="text-base text-[#2A2A2A]/60 mb-8 max-w-xl mx-auto leading-relaxed tracking-wide">
            此頁面即將上線，敬請期待。
          </p>
          <Link href="/d/library" className="inline-block px-6 py-3 bg-[#2A2A2A] text-[#F5F2ED] hover:bg-[#1A1A1A] transition-colors tracking-wider">
            ← 返回藏經閣
          </Link>
        </div>
      </section>

      <VersionSwitcher />
    </div>
  );
}
