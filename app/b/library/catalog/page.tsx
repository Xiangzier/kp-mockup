import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";

export default function CatalogB() {
  return (
    <div className="min-h-screen bg-white">
      <div className="h-1 bg-[#E8C840]" />
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/b" className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span className="text-lg font-bold text-[#353432]" style={{ fontFamily: "var(--font-serif-tc)" }}>
              {content.orgName}
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <Link key={item} href={item === "藏經閣" ? "/b/library" : "#"} className="text-sm transition-colors cursor-pointer font-medium" style={{ color: item === "藏經閣" ? "#00438C" : "#353432" }}>
                {item}
              </Link>
            ))}
            <button className="px-5 py-2 bg-[#00438C] text-white text-sm rounded-full hover:bg-[#002F63] transition-colors">{content.navCta}</button>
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
          <Link href="/b/library" className="inline-block px-6 py-3 bg-[#00438C] text-white rounded-full hover:bg-[#002F63] transition-colors">
            ← 返回藏經閣
          </Link>
        </div>
      </section>

      <VersionSwitcher />
    </div>
  );
}
