import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import VersionSwitcher from "@/components/VersionSwitcher";
import HeroQuoteCarousel from "@/components/HeroQuoteCarousel";

export default function VersionB() {
  return (
    <div className="min-h-screen bg-white">
      {/* Gold top stripe */}
      <div className="h-1 bg-[#E8C840]" />

      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo01.png" alt="Logo" width={40} height={40} />
            <span
              className="text-lg font-bold text-[#353432]"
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
                  href="/b/library"
                  className="text-sm text-[#353432] hover:text-[#00438C] transition-colors cursor-pointer font-medium"
                >
                  {item}
                </Link>
              ) : (
                <span
                  key={item}
                  className="text-sm text-[#353432] hover:text-[#00438C] transition-colors cursor-pointer font-medium"
                >
                  {item}
                </span>
              )
            )}
            <button className="px-5 py-2 bg-[#00438C] text-white text-sm rounded-full hover:bg-[#002F63] transition-colors">
              {content.navCta}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero — Centered, Clean */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Bodhi tree background */}
        <div className="absolute inset-0">
          <Image
            src="/hero-tree.png"
            alt=""
            fill
            className="object-cover opacity-[0.33]"
            priority
          />
        </div>
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <HeroQuoteCarousel
            quotes={content.hero.quotes}
            dotColor="bg-[#00438C]"
            dotInactiveColor="bg-[#00438C]/30"
            dotAlign="center"
            quoteClassName="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#353432] mb-6"
            quoteStyle={{ fontFamily: "var(--font-serif-tc)", lineHeight: 1.4 }}
            sourceClassName="text-lg text-[#6B7280]"
          />
          <div className="mt-10">
            <button className="px-10 py-4 bg-[#00438C] text-white text-lg rounded-full hover:bg-[#002F63] transition-colors shadow-sm">
              {content.hero.cta}
            </button>
          </div>
        </div>
      </section>

      {/* Slogan Banner */}
      <section className="py-5 bg-[#E8C840]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2
            className="text-xl md:text-2xl font-bold text-white tracking-widest"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            {content.slogan}
          </h2>
        </div>
      </section>

      {/* About */}
      <section className="py-24 bg-[#FDF8ED]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h3
            className="text-2xl font-bold mb-8 text-[#353432]"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            關於我們
          </h3>
          <p className="text-lg leading-[2] text-[#353432]">
            {content.about.text}
          </p>
          <a
            href="#"
            className="inline-block mt-8 text-[#00438C] font-medium hover:underline"
          >
            閱讀更多 →
          </a>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-6 bg-[#00438C]">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-white text-center">
          <div>
            <span className="text-2xl font-bold text-[#E8C840]">29+</span>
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
      </section>

      {/* Scriptures — 3 Column Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-1 h-8 bg-[#E8C840]" />
            <h3
              className="text-2xl font-bold text-[#353432]"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              最新出版
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.scriptures.map((s, i) => (
              <div
                key={i}
                className="flex flex-col border-t-3 border-[#E8C840] bg-white shadow-sm hover:shadow-md transition-shadow rounded-b-lg p-6 group"
                style={{ borderTopWidth: "3px", borderTopColor: "#E8C840" }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#E8C840] text-white font-medium">
                    {s.toh}
                  </span>
                  <span className="text-xs text-[#6B7280]">{s.category}</span>
                </div>
                <h4
                  className="text-lg font-bold mb-3 text-[#353432]"
                  style={{ fontFamily: "var(--font-serif-tc)" }}
                >
                  {s.title}
                </h4>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {s.summary}
                </p>
                <a
                  href="#"
                  className="inline-block mt-auto pt-4 text-sm text-[#00438C] font-medium group-hover:underline"
                >
                  開始閱讀
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation + Newsletter */}
      <section className="py-16 bg-[#00438C]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col bg-white/10 rounded-xl p-8">
            <h3
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              薪火相傳的佛典漢譯計畫
            </h3>
            <p className="text-white/80 leading-relaxed mb-6 flex-1">
              {content.donation.text}
            </p>
            <button className="w-full py-3 bg-[#E8C840] text-[#353432] font-bold rounded-lg hover:bg-[#D4B535] transition-colors shadow">
              了解更多
            </button>
          </div>
          <div className="flex flex-col bg-white/10 rounded-xl p-8">
            <h3
              className="text-xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-serif-tc)" }}
            >
              訂閱電子報
            </h3>
            <p className="text-white/60 text-sm mb-6 flex-1">掌握最新譯經動態</p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Address"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm outline-none focus:border-[#E8C840]"
              />
              <button className="w-full py-3 bg-[#E8C840] text-[#353432] font-bold text-sm rounded-lg hover:bg-[#D4B535] transition-colors">
                訂閱
              </button>
            </div>
          </div>
        </div>
      </section>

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
              <div className="flex items-center gap-4 mt-4">
                <a href="#" className="text-white/50 hover:text-[#E8C840] transition-colors" aria-label="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-white/50 hover:text-[#E8C840] transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" className="text-white/50 hover:text-[#E8C840] transition-colors" aria-label="WeChat">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05a6.93 6.93 0 01-.273-1.904c0-3.832 3.59-6.894 7.771-6.894.275 0 .544.022.811.048C17.05 4.31 13.2 2.188 8.691 2.188zm-2.6 4.408a1.09 1.09 0 11-.001 2.18 1.09 1.09 0 010-2.18zm5.6 0a1.09 1.09 0 11-.001 2.18 1.09 1.09 0 010-2.18zM16 9.503c-3.866 0-7 2.757-7 6.16 0 3.402 3.134 6.16 7 6.16a8.632 8.632 0 002.41-.345.71.71 0 01.584.08l1.56.912a.264.264 0 00.136.044.238.238 0 00.236-.24c0-.058-.023-.117-.039-.174l-.32-1.209a.48.48 0 01.174-.544C22.063 18.857 23 17.193 23 15.664c0-3.403-3.134-6.16-7-6.16zm-2.845 3.396a.905.905 0 11-.001 1.81.905.905 0 010-1.81zm5.6 0a.905.905 0 11-.001 1.81.905.905 0 010-1.81z"/></svg>
                </a>
                <a href="#" className="text-white/50 hover:text-[#E8C840] transition-colors" aria-label="LINE">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386a.63.63 0 01-.63-.629V8.108a.63.63 0 01.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016a.63.63 0 01-.63.629.626.626 0 01-.51-.262l-2.428-3.296v2.929a.63.63 0 01-1.26 0V8.108a.628.628 0 01.63-.63c.2 0 .385.096.51.262l2.428 3.294V8.108a.63.63 0 011.26 0v4.771zm-5.741 0a.63.63 0 01-1.26 0V8.108a.63.63 0 011.26 0v4.771zm-2.466.629H4.917a.63.63 0 01-.63-.629V8.108a.63.63 0 011.26 0v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#E8C840]">關於我們</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>願景使命</li>
                <li>譯經事業</li>
                <li>團隊介紹</li>
                <li>譯者招募</li>
                <li>聯絡我們</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#E8C840]">藏經閣</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>藏經閣首頁</li>
                <li>新譯佛典</li>
                <li>待譯佛典</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#E8C840]">學習資源</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>智悲教言</li>
                <li>譯者分享</li>
                <li>系列課程</li>
                <li>專題講座</li>
                <li>其他資源</li>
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
