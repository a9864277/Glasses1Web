"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const links = [
  { href: "#about", label: "關於我們" },
  { href: "#products", label: "商品特色" },
  { href: "#services", label: "服務項目" },
  { href: "#contact", label: "聯絡我們" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-cream/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:py-4">
        <a href="#top" className="flex items-center gap-3">
          <BrandMark size={42} />
          <span className="font-serif text-lg font-semibold tracking-widest text-brand-ink md:text-xl">
            真善美眼鏡
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm tracking-widest text-brand-ink/80 transition hover:text-brand-navy"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact-form"
              className="rounded-full bg-brand-navy px-5 py-2 text-sm font-medium tracking-widest text-brand-cream transition hover:bg-brand-navyDark"
            >
              預約驗光
            </a>
          </li>
        </ul>

        <button
          className="md:hidden"
          aria-label="開啟選單"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-brand-ink/10 bg-brand-cream md:hidden">
          <ul className="flex flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block py-2 text-sm tracking-widest text-brand-ink/80"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact-form"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-brand-navy px-5 py-2 text-sm font-medium tracking-widest text-brand-cream"
              >
                預約驗光
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
