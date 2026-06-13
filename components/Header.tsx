"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/blog", label: "Blog" },
  { href: "/sss", label: "SSS" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#faf7f2]/90 backdrop-blur-sm border-b border-[#e8dfce]/60">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span
              className="w-8 h-8 rounded-full bg-[#6b7a5d] flex items-center justify-center text-[#faf7f2] text-sm font-medium"
              aria-hidden
            >
              DZ
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[15px] font-semibold tracking-tight text-[#2a2a28]">
                Dingin Zihin
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#7a7670]">
                Psikoloji
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Ana menü">
            {NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-[#2a2a28]"
                      : "text-[#4a4a45] hover:text-[#2a2a28]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link href="/randevu" className="btn-primary !py-2.5 !px-5 !text-[12px]">
              Randevu Al
            </Link>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 text-[#2a2a28]"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 7h18" strokeLinecap="round" />
                  <path d="M3 12h18" strokeLinecap="round" />
                  <path d="M3 17h18" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="lg:hidden py-4 border-t border-[#e8dfce]/60">
            <nav className="flex flex-col gap-1" aria-label="Mobil menü">
              {NAV.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "text-[#2a2a28] bg-[#e8dfce]/40"
                        : "text-[#4a4a45]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/randevu"
                onClick={() => setOpen(false)}
                className="mt-2 btn-primary"
              >
                Randevu Al
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
