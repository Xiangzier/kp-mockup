import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import HeroQuoteCarousel from "@/components/HeroQuoteCarousel";

export default function VersionE() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F2ED" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#2A2A2A]/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={36} height={36} />
            <span
              className="text-base font-bold text-[#2A2A2A]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              {content.orgName}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {content.nav.map((item) =>
              item === "藏經閣" ? (
                <Link
                  key={item}
                  href="/d/library"
                  className="text-sm text-[#2A2A2A]/60 hover:text-[#2A2A2A] transition-colors cursor-pointer tracking-wide"
                >
                  {item}
                </Link>
              ) : (
                <span
                  key={item}
                  className="text-sm text-[#2A2A2A]/60 hover:text-[#2A2A2A] transition-colors cursor-pointer tracking-wide"
                >
                  {item}
                </span>
              )
            )}
            <button className="px-5 py-2 bg-[#2A2A2A] text-[#F5F2ED] text-sm rounded hover:bg-[#1A1A1A] transition-colors">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero — Zen minimalism with ink wash feel */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        {/* Subtle circular halo */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.08]"
          style={{
            background:
              "radial-gradient(circle, #C8A84E 0%, transparent 70%)",
          }}
        />
        {/* Fine horizontal lines — ink ruled paper */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 39px, #2A2A2A 40px)`,
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          {/* Small decorative element */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px w-12 bg-[#C8A84E]/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C8A84E]/50" />
            <div className="h-px w-12 bg-[#C8A84E]/40" />
          </div>
          <HeroQuoteCarousel
            quotes={content.hero.quotes}
            dotColor="bg-[#C8A84E]"
            dotInactiveColor="bg-[#C8A84E]/30"
            dotAlign="center"
            quoteClassName="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2A2A2A] mb-8"
            quoteStyle={{
              fontFamily: "var(--font-serif-tc)",
              lineHeight: 1.5,
              letterSpacing: "0.05em",
            }}
            sourceClassName="text-base text-[#2A2A2A]/50 tracking-wide"
          />
          <div className="mt-14">
            <button className="px-10 py-3.5 bg-[#2A2A2A] text-[#F5F2ED] text-base tracking-wider hover:bg-[#1A1A1A] transition-all duration-300">
              {content.hero.cta}
            </button>
          </div>
        </div>
      </section>

      {/* Slogan divider */}
      <section className="py-10" style={{ backgroundColor: "#F5F2ED" }}>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-6 mb-5">
            <div className="h-px w-20 bg-[#C8A84E]/40" />
            <div className="w-2 h-2 rounded-full bg-[#C8A84E]/50" />
            <div className="h-px w-20 bg-[#C8A84E]/40" />
          </div>
          <h2
            className="text-xl md:text-2xl text-[#2A2A2A]/70 tracking-[0.3em]"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            {content.slogan}
          </h2>
        </div>
      </section>

      {/* About — clean single column */}
      <section className="py-20" style={{ backgroundColor: "#EBE7DF" }}>
        <div className="max-w-2xl mx-auto px-6">
          <h3
            className="text-2xl font-bold text-[#2A2A2A] mb-8 text-center"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            關於我們
          </h3>
          <div className="border-t border-b border-[#C8A84E]/30 py-10">
            <p className="text-base leading-[2.2] text-[#2A2A2A]/80 text-justify">
              {content.about.text}
            </p>
          </div>
          <div className="text-center mt-8">
            <a
              href="#"
              className="text-sm text-[#2A2A2A]/60 hover:text-[#2A2A2A] transition-colors tracking-wider border-b border-[#2A2A2A]/30 pb-1"
            >
              了解更多 →
            </a>
          </div>
        </div>
      </section>

      {/* Scriptures — Minimal cards with ink-wash aesthetic */}
      <section className="py-24" style={{ backgroundColor: "#F5F2ED" }}>
        <div className="max-w-5xl mx-auto px-6">
          <h3
            className="text-2xl font-bold text-[#2A2A2A] mb-16 text-center"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            最新出版
          </h3>
          <div className="space-y-0 divide-y divide-[#2A2A2A]/10">
            {content.scriptures.map((s, i) => (
              <div key={i} className="py-10 group">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Left: Toh number — seal stamp style */}
                  <div className="md:col-span-2 flex md:justify-center">
                    <div className="w-16 h-16 border-2 border-[#C8A84E]/50 rounded flex items-center justify-center relative">
                      <div className="text-center">
                        <div className="text-[10px] text-[#C8A84E] uppercase tracking-wider font-medium">
                          Toh
                        </div>
                        <div
                          className="text-lg font-bold text-[#2A2A2A]/80"
                          style={{ fontFamily: "var(--font-serif-tc)" }}
                        >
                          {s.toh.replace("TOH ", "")}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Right: content */}
                  <div className="md:col-span-10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-[#C8A84E] tracking-wider font-medium">
                        {s.category}
                      </span>
                    </div>
                    <h4
                      className="text-xl font-bold mb-3 text-[#2A2A2A] group-hover:text-[#2A2A2A]/80 transition-colors"
                      style={{ fontFamily: "var(--font-serif-tc)" }}
                    >
                      {s.title}
                    </h4>
                    <p className="text-sm text-[#2A2A2A]/65 leading-relaxed max-w-xl">
                      {s.summary}
                    </p>
                    <a
                      href="#"
                      className="inline-block mt-4 text-sm text-[#C8A84E] hover:text-[#B0912F] transition-colors font-medium"
                    >
                      閱讀全文 →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation + Newsletter — side by side */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {/* Donation */}
        <div className="py-16 px-6 bg-[#1A1A1A] flex items-center justify-center relative overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-[0.1]"
            style={{
              background:
                "radial-gradient(circle, #C8A84E 0%, transparent 70%)",
            }}
          />
          <div className="max-w-md text-center relative z-10">
            <h3
              className="text-2xl font-bold mb-6 text-[#F5F2ED]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              護持譯經
            </h3>
            <p className="text-base text-[#F5F2ED]/70 leading-relaxed mb-8">
              {content.donation.text}
            </p>
            <button className="px-8 py-3 bg-[#C8A84E] text-[#1A1A1A] font-medium tracking-wider hover:bg-[#D4B85E] transition-all duration-300">
              了解更多
            </button>
          </div>
        </div>
        {/* Newsletter */}
        <div className="py-16 px-6 flex items-center justify-center" style={{ backgroundColor: "#EBE7DF" }}>
          <div className="max-w-md text-center">
            <h3
              className="text-2xl font-bold mb-3 text-[#2A2A2A]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              訂閱電子報
            </h3>
            <p className="text-sm text-[#2A2A2A]/50 mb-8 tracking-wide">
              掌握最新譯經動態
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 px-5 py-3 bg-transparent border-b-2 border-[#2A2A2A]/20 text-[#2A2A2A] placeholder-[#2A2A2A]/30 outline-none focus:border-[#C8A84E] transition-colors text-sm"
              />
              <button className="px-6 py-3 bg-[#2A2A2A] text-[#F5F2ED] text-sm tracking-wider hover:bg-[#1A1A1A] transition-all duration-300">
                訂閱
              </button>
            </div>
          </div>
        </div>
      </section>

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
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="#"
                  className="text-[#F5F2ED]/40 hover:text-[#C8A84E] transition-colors"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-[#F5F2ED]/40 hover:text-[#C8A84E] transition-colors"
                  aria-label="Instagram"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-[#F5F2ED]/40 hover:text-[#C8A84E] transition-colors"
                  aria-label="WeChat"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05a6.93 6.93 0 01-.273-1.904c0-3.832 3.59-6.894 7.771-6.894.275 0 .544.022.811.048C17.05 4.31 13.2 2.188 8.691 2.188zm-2.6 4.408a1.09 1.09 0 11-.001 2.18 1.09 1.09 0 010-2.18zm5.6 0a1.09 1.09 0 11-.001 2.18 1.09 1.09 0 010-2.18zM16 9.503c-3.866 0-7 2.757-7 6.16 0 3.402 3.134 6.16 7 6.16a8.632 8.632 0 002.41-.345.71.71 0 01.584.08l1.56.912a.264.264 0 00.136.044.238.238 0 00.236-.24c0-.058-.023-.117-.039-.174l-.32-1.209a.48.48 0 01.174-.544C22.063 18.857 23 17.193 23 15.664c0-3.403-3.134-6.16-7-6.16zm-2.845 3.396a.905.905 0 11-.001 1.81.905.905 0 010-1.81zm5.6 0a.905.905 0 11-.001 1.81.905.905 0 010-1.81z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-[#F5F2ED]/40 hover:text-[#C8A84E] transition-colors"
                  aria-label="LINE"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386a.63.63 0 01-.63-.629V8.108a.63.63 0 01.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016a.63.63 0 01-.63.629.626.626 0 01-.51-.262l-2.428-3.296v2.929a.63.63 0 01-1.26 0V8.108a.628.628 0 01.63-.63c.2 0 .385.096.51.262l2.428 3.294V8.108a.63.63 0 011.26 0v4.771zm-5.741 0a.63.63 0 01-1.26 0V8.108a.63.63 0 011.26 0v4.771zm-2.466.629H4.917a.63.63 0 01-.63-.629V8.108a.63.63 0 011.26 0v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#C8A84E] text-sm tracking-wider">
                關於我們
              </h4>
              <ul className="space-y-2 text-xs text-[#F5F2ED]/50">
                <li>願景使命</li>
                <li>譯經事業</li>
                <li>團隊介紹</li>
                <li>譯者招募</li>
                <li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#C8A84E] text-sm tracking-wider">
                藏經閣
              </h4>
              <ul className="space-y-2 text-xs text-[#F5F2ED]/50">
                <li>藏經閣首頁</li>
                <li>新譯佛典</li>
                <li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#C8A84E] text-sm tracking-wider">
                學習資源
              </h4>
              <ul className="space-y-2 text-xs text-[#F5F2ED]/50">
                <li>智悲教言</li>
                <li>譯者分享</li>
                <li>系列課程</li>
                <li>專題講座</li>
                <li>其他資源</li>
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
