"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export type BlogShareBarProps = {
  /** Tam URL; boşsa istemcide `window.location.href` ile tamamlanır (SSG uyumu). */
  url: string;
  title: string;
  /** Dikey düzen (masaüstü yan sütun) */
  variant?: "vertical" | "horizontal";
  className?: string;
};

export function BlogShareBar({
  url,
  title,
  variant = "vertical",
  className = "",
}: BlogShareBarProps) {
  const [resolvedUrl, setResolvedUrl] = useState(url);

  useEffect(() => {
    if (url) return;
    setResolvedUrl(typeof window !== "undefined" ? window.location.href : "");
  }, [url]);

  const effectiveUrl = resolvedUrl || url;
  const encodedUrl = encodeURIComponent(effectiveUrl);
  const encodedTitle = encodeURIComponent(title);
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title}\n${effectiveUrl}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const xHref = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;

  const baseBtn =
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-outline-variant/20 bg-surface-alt/80 text-accent shadow-sm transition-all hover:border-transparent hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const inner = (
    <>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={baseBtn}
        aria-label="WhatsApp ile paylaş"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
      </a>
      <a
        href={facebookHref}
        target="_blank"
        rel="noopener noreferrer"
        className={baseBtn}
        aria-label="Facebook’ta paylaş"
      >
        <FacebookIcon className="h-5 w-5" />
      </a>
      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseBtn} font-bold text-sm`}
        aria-label="X’te paylaş"
      >
        𝕏
      </a>
    </>
  );

  if (variant === "horizontal") {
    return (
      <div
        className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
        role="group"
        aria-label="Paylaş"
      >
        {inner}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col gap-4 ${className}`}
      role="group"
      aria-label="Paylaş"
    >
      {inner}
    </div>
  );
}
