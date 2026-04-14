"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const versions = [
  { href: "/a", label: "A 大地", color: "bg-[#BA5B49]" },
  { href: "/b", label: "B 金藍", color: "bg-[#E8C840]" },
  { href: "/c", label: "C 東彩", color: "bg-[#C23B22]" },
  { href: "/d", label: "D 禪墨", color: "bg-[#C8A84E]" },
];

export default function VersionSwitcher() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2 rounded-full bg-white/90 backdrop-blur-md shadow-lg px-2 py-2 border border-gray-200">
      {versions.map((v) => {
        const active = pathname === v.href;
        return (
          <Link
            key={v.href}
            href={v.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              active
                ? "bg-gray-900 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span
              className={`inline-block w-3 h-3 rounded-full ${v.color}`}
            />
            {v.label}
          </Link>
        );
      })}
    </div>
  );
}
