import Link from "next/link";

const versions = [
  {
    href: "/a",
    label: "方案 A",
    name: "大地",
    desc: "取材自藏傳佛教攝影的大地色系——赤陶、金赭、鼠尾草綠。沉靜、大地、冥想感。",
    colors: ["#BA5B49", "#B09B4A", "#A5C8B0", "#9AAAD4", "#EDEAE4"],
  },
  {
    href: "/b",
    label: "方案 B",
    name: "金藍",
    desc: "延續 2024 年設計方案的金黃與藏藍雙色系。明亮、穩重、機構感。",
    colors: ["#E8C840", "#00438C", "#FDF8ED", "#FFFFFF", "#353432"],
  },
  {
    href: "/c",
    label: "方案 C",
    name: "東彩",
    desc: "Trendy Dharma——朱紅、靛藍、湖藍的明亮東方拼貼風格。年輕、鮮明、高辨識度。",
    colors: ["#F0DC5E", "#FAF7F0", "#C8A84E", "#C23B22", "#1B2D5A", "#2E8B9A"],
  },
  {
    href: "/d",
    label: "方案 D",
    name: "禪墨",
    desc: "Zen Manuscript——沙米、灰、黑的極低飽和。細線紋理、光暈效果、印章感圖形。極簡、禪意。",
    colors: ["#F0DC5E", "#FAF7F0", "#C8A84E", "#D2C8B8", "#C0C0C0", "#1A1A1A"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F3EF] flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-16">
          <h1
            className="text-3xl font-bold mb-3"
            style={{ fontFamily: "var(--font-serif-tc)" }}
          >
            圓滿法藏·佛典漢譯
          </h1>
          <p className="text-lg text-[#6B7280]">網站設計方案比較</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {versions.map((v) => (
            <Link
              key={v.href}
              href={v.href}
              className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex h-16">
                {v.colors.map((c, i) => (
                  <div
                    key={i}
                    className="flex-1"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              <div className="p-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm text-[#6B7280]">{v.label}</span>
                  <h2
                    className="text-xl font-bold"
                    style={{ fontFamily: "var(--font-serif-tc)" }}
                  >
                    {v.name}
                  </h2>
                </div>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {v.desc}
                </p>
                <div className="mt-4 text-sm font-medium text-[#00438C] group-hover:underline">
                  查看方案 →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
