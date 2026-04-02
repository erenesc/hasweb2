"use client";

import Image from "next/image";
import Link from "next/link";
import { Car, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  SocialFacebook,
  SocialInstagram,
  SocialX,
} from "@/components/icons/social";

const navItems = [
  { href: "/", label: "Anasayfa" },
  { href: "/ilanlar", label: "İlanlar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/nasil-calisir", label: "Nasıl Çalışır?" },
  { href: "/sss", label: "SSS" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
] as const;

const socialLinks = [
  {
    href: "https://instagram.com",
    label: "Instagram",
    Icon: SocialInstagram,
    className:
      "bg-gradient-to-br from-[#f09433] from-0% via-[#e6683c] via-40% to-[#bc1888] to-100% text-white shadow-sm hover:brightness-110 hover:shadow-md",
  },
  {
    href: "https://facebook.com",
    label: "Facebook",
    Icon: SocialFacebook,
    className:
      "bg-[#1877F2] text-white shadow-sm hover:bg-[#1470ea] hover:shadow-md",
  },
  {
    href: "https://x.com",
    label: "X",
    Icon: SocialX,
    className:
      "bg-black text-white shadow-sm hover:bg-neutral-800 hover:shadow-lg",
  },
] as const;

function linkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({
  pathname,
  onNavigate,
  variant = "horizontal",
  className = "",
}: {
  pathname: string;
  onNavigate?: () => void;
  variant?: "horizontal" | "vertical";
  className?: string;
}) {
  const vertical = variant === "vertical";

  return (
    <div
      className={
        vertical
          ? `flex flex-col gap-1 ${className}`
          : `flex flex-wrap items-center justify-end gap-x-7 gap-y-2 lg:gap-x-8 ${className}`
      }
    >
      {navItems.map(({ href, label }) => {
        const active = linkActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`relative rounded-lg px-1 py-2 text-lg font-medium tracking-tight transition-colors ${
              vertical
                ? active
                  ? "border-l-4 border-primary pl-3 font-semibold text-primary"
                  : "border-l-4 border-transparent pl-3 text-slate-700 hover:bg-slate-50 hover:text-on-surface"
                : active
                  ? "font-semibold text-primary"
                  : "text-slate-700 hover:text-on-surface"
            }`}
          >
            {label}
            {!vertical && active ? (
              <span
                className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-primary"
                aria-hidden
              />
            ) : null}
          </Link>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 z-50 w-full">
        <nav
          className="border-b border-slate-200/50 bg-white/80 shadow-[0_1px_2px_rgba(15,23,42,0.05)] backdrop-blur-md"
          aria-label="Ana navigasyon"
        >
          <div className="container flex min-h-20 items-center justify-between gap-3 py-2.5 md:min-h-24 md:gap-4 md:py-3">
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label="Ana sayfa"
            >
              <Image
                src="/logo.png"
                alt="Digital Atelier"
                width={250}
                height={60}
                className="h-9 w-auto sm:h-10 md:h-14"
                priority
              />
            </Link>

            <div className="hidden min-w-0 flex-1 items-center justify-end md:flex">
              <NavLinks pathname={pathname} variant="horizontal" />

              <div
                className="mx-5 hidden h-8 w-px shrink-0 bg-slate-300 md:block lg:mx-6"
                aria-hidden
              />

              <Link
                href="/teklif-al"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-base font-bold tracking-tight text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98] lg:px-5 lg:py-3"
              >
                <Car
                  className="h-5 w-5 shrink-0 transition-transform group-hover:-rotate-6"
                  aria-hidden
                />
                <span className="hidden sm:inline">Ücretsiz Teklif Al</span>
                <span className="sm:hidden">Teklif Al</span>
              </Link>

              <div className="ml-4 flex shrink-0 items-center gap-2 lg:ml-5 lg:gap-2.5">
                {socialLinks.map(({ href, label, Icon, className }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 lg:h-10 lg:w-10 ${className}`}
                    aria-label={label}
                  >
                    <Icon className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="/teklif-al"
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg hover:shadow-primary/30"
              >
                <Car className="h-4 w-4 shrink-0" aria-hidden />
                <span>Teklif</span>
              </Link>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-on-surface shadow-sm transition-colors hover:bg-slate-50"
                onClick={() => setMobileOpen((o) => !o)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
              >
                {mobileOpen ? (
                  <X className="h-6 w-6" aria-hidden />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {mobileOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px] md:hidden"
            aria-label="Menüyü kapat"
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="mobile-nav-panel"
            className="fixed left-0 right-0 top-20 z-50 max-h-[min(75vh,calc(100dvh-5rem))] overflow-y-auto border-b border-slate-200/80 bg-white/95 shadow-xl backdrop-blur-lg md:hidden"
          >
            <div className="container px-4 py-5">
              <NavLinks
                pathname={pathname}
                variant="vertical"
                onNavigate={() => setMobileOpen(false)}
                className="border-b border-slate-100 pb-4"
              />
              <div className="flex items-center justify-center gap-3 pt-5">
                {socialLinks.map(({ href, label, Icon, className }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-110 ${className}`}
                    aria-label={label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
