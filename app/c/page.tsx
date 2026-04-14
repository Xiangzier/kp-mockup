import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import HeroQuoteCarousel from "@/components/HeroQuoteCarousel";

export default function VersionD() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF7F0" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-[#FAF7F0]/90 backdrop-blur-md border-b border-[#C8A84E]/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span
              className="text-lg font-bold text-[#1A1A1A]"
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
                  href="/c/library"
                  className="text-sm text-[#1A1A1A]/70 hover:text-[#C23B22] transition-colors cursor-pointer font-medium"
                >
                  {item}
                </Link>
              ) : (
                <span
                  key={item}
                  className="text-sm text-[#1A1A1A]/70 hover:text-[#C23B22] transition-colors cursor-pointer font-medium"
                >
                  {item}
                </span>
              )
            )}
            <button className="px-5 py-2 bg-[#C23B22] text-white text-sm rounded-lg hover:bg-[#A83020] transition-colors shadow-sm">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero — Bold Vermillion CTA, Eastern collage feel */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#FAF7F0" }}>
        {/* Rice paper texture pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, #C8A84E 1px, transparent 1px),
                            radial-gradient(circle at 80% 70%, #C8A84E 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
        <div className="max-w-6xl mx-auto px-6 py-28 md:py-36 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Left: quote carousel */}
            <div className="md:col-span-7 space-y-8">
              <HeroQuoteCarousel
                quotes={content.hero.quotes}
                dotColor="bg-[#C23B22]"
                dotInactiveColor="bg-[#C23B22]/30"
                quoteClassName="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]"
                quoteStyle={{ fontFamily: "var(--font-serif-tc)", lineHeight: 1.3 }}
                sourceClassName="text-lg text-[#1A1A1A]/50 mt-8"
              />
              <button className="px-10 py-4 bg-[#C23B22] text-white text-lg font-medium rounded-lg hover:bg-[#A83020] transition-colors shadow-md">
                {content.hero.cta}
              </button>
            </div>
            {/* Right: stupa illustration */}
            <div className="md:col-span-5 hidden md:flex items-center justify-center">
              <Image
                src="/hero-stupa.png"
                alt="Stupa illustration"
                width={480}
                height={480}
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Slogan + Translation progress — Indigo band */}
      <section className="py-6 bg-[#1B2D5A]">
        <div className="max-w-6xl mx-auto px-6 space-y-4">
          <h2
            className="text-xl md:text-2xl font-bold text-[#F0DC5E] tracking-widest text-center"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            {content.slogan}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-white text-center">
            <div>
              <span className="text-2xl font-bold text-[#F0DC5E]">29+</span>
              <span className="ml-2 text-sm">部經典已翻譯</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white/20" />
            <div>
              <span className="text-sm">涵蓋</span>
              <span className="ml-1 font-bold">甘珠爾 · 丹珠爾</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white/20" />
            <div>
              <span className="text-sm">持續翻譯中</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24" style={{ backgroundColor: "#FAF7F0" }}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-1 bg-[#C23B22]" />
              <h3
                className="text-2xl font-bold text-[#1A1A1A]"
                style={{ fontFamily: "var(--font-serif-tc)" }}
              >
                關於我們
              </h3>
            </div>
            <p className="text-lg leading-[2] text-[#1A1A1A]/80">
              {content.about.text}
            </p>
            <a href="#" className="inline-block mt-6 text-[#C23B22] font-medium hover:underline">
              了解更多 →
            </a>
          </div>
          <div className="md:col-span-5 flex items-center justify-center">
            <Image
              src="/about-scripture.jpg"
              alt="Buddhist scripture"
              width={480}
              height={360}
              className="rounded-xl object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Scriptures — Cards with color-coded left accents */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-1 bg-[#C23B22]" />
            <h3 className="text-2xl font-bold text-[#1A1A1A]" style={{ fontFamily: "var(--font-serif-tc)" }}>
              最新出版
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.scriptures.map((s, i) => {
              const accents = ["#C23B22", "#1B2D5A", "#2E8B9A"];
              return (
                <div key={i} className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow bg-white group">
                  {/* Color top bar */}
                  <div className="h-2" style={{ backgroundColor: accents[i] }} />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full text-white font-medium"
                        style={{ backgroundColor: accents[i] }}
                      >
                        {s.toh}
                      </span>
                      <span className="text-xs text-[#1A1A1A]/50">{s.category}</span>
                    </div>
                    <h4 className="text-lg font-bold mb-3 text-[#1A1A1A]" style={{ fontFamily: "var(--font-serif-tc)" }}>
                      {s.title}
                    </h4>
                    <p className="text-sm text-[#1A1A1A]/60 leading-relaxed">{s.summary}</p>
                    <a href="#" className="inline-block mt-4 text-sm font-medium group-hover:underline" style={{ color: accents[i] }}>
                      閱讀全文 →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Donation + Newsletter — side by side on md+ */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {/* Donation */}
        <div className="py-16 px-6 bg-[#2E8B9A] flex items-center justify-center">
          <div className="max-w-md text-center">
            <h3 className="text-2xl font-bold mb-6 text-white" style={{ fontFamily: "var(--font-serif-tc)" }}>
              護持譯經
            </h3>
            <p className="text-base text-white/85 leading-relaxed mb-8">
              {content.donation.text}
            </p>
            <button className="px-8 py-3 bg-[#F0DC5E] text-[#1A1A1A] font-bold rounded-lg hover:bg-[#E0CC4E] transition-colors shadow">
              了解更多
            </button>
          </div>
        </div>
        {/* Newsletter */}
        <div className="py-16 px-6 flex items-center justify-center" style={{ backgroundColor: "#FAF7F0" }}>
          <div className="max-w-md text-center">
            <h3 className="text-2xl font-bold mb-3 text-[#1A1A1A]" style={{ fontFamily: "var(--font-serif-tc)" }}>
              訂閱電子報
            </h3>
            <p className="text-[#1A1A1A]/50 mb-8">掌握最新譯經動態</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 px-5 py-3 rounded-lg border border-[#C8A84E]/30 bg-white text-[#1A1A1A] placeholder-[#1A1A1A]/30 outline-none focus:border-[#C23B22] transition-colors"
              />
              <button className="px-8 py-3 bg-[#C23B22] text-white font-medium rounded-lg hover:bg-[#A83020] transition-colors">
                訂閱
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer — Indigo */}
      <footer className="py-16 bg-[#1B2D5A] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/logo01.png" alt="Logo" width={32} height={32} />
                <span className="font-bold text-[#F0DC5E]" style={{ fontFamily: "var(--font-serif-tc)" }}>
                  {content.orgName}
                </span>
              </div>
              <p className="text-sm text-white/50">{content.orgNameEn}</p>
              <div className="flex items-center gap-4 mt-4">
                <a href="#" className="text-white/50 hover:text-[#F0DC5E] transition-colors" aria-label="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-white/50 hover:text-[#F0DC5E] transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" className="text-white/50 hover:text-[#F0DC5E] transition-colors" aria-label="WeChat">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05a6.93 6.93 0 01-.273-1.904c0-3.832 3.59-6.894 7.771-6.894.275 0 .544.022.811.048C17.05 4.31 13.2 2.188 8.691 2.188zm-2.6 4.408a1.09 1.09 0 11-.001 2.18 1.09 1.09 0 010-2.18zm5.6 0a1.09 1.09 0 11-.001 2.18 1.09 1.09 0 010-2.18zM16 9.503c-3.866 0-7 2.757-7 6.16 0 3.402 3.134 6.16 7 6.16a8.632 8.632 0 002.41-.345.71.71 0 01.584.08l1.56.912a.264.264 0 00.136.044.238.238 0 00.236-.24c0-.058-.023-.117-.039-.174l-.32-1.209a.48.48 0 01.174-.544C22.063 18.857 23 17.193 23 15.664c0-3.403-3.134-6.16-7-6.16zm-2.845 3.396a.905.905 0 11-.001 1.81.905.905 0 010-1.81zm5.6 0a.905.905 0 11-.001 1.81.905.905 0 010-1.81z"/></svg>
                </a>
                <a href="#" className="text-white/50 hover:text-[#F0DC5E] transition-colors" aria-label="LINE">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386a.63.63 0 01-.63-.629V8.108a.63.63 0 01.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016a.63.63 0 01-.63.629.626.626 0 01-.51-.262l-2.428-3.296v2.929a.63.63 0 01-1.26 0V8.108a.628.628 0 01.63-.63c.2 0 .385.096.51.262l2.428 3.294V8.108a.63.63 0 011.26 0v4.771zm-5.741 0a.63.63 0 01-1.26 0V8.108a.63.63 0 011.26 0v4.771zm-2.466.629H4.917a.63.63 0 01-.63-.629V8.108a.63.63 0 011.26 0v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#F0DC5E]">關於我們</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>願景使命</li>
                <li>譯經事業</li>
                <li>團隊介紹</li>
                <li>譯者招募</li>
                <li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#F0DC5E]">藏經閣</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>藏經閣首頁</li>
                <li>新譯佛典</li>
                <li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#F0DC5E]">學習資源</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>智悲教言</li>
                <li>譯者分享</li>
                <li>系列課程</li>
                <li>專題講座</li>
                <li>其他資源</li>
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
