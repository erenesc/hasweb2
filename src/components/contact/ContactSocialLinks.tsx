import {
  SocialFacebook,
  SocialInstagram,
  SocialX,
} from "@/components/icons/social";

const items = [
  {
    href: "https://instagram.com",
    label: "Instagram",
    Icon: SocialInstagram,
  },
  {
    href: "https://facebook.com",
    label: "Facebook",
    Icon: SocialFacebook,
  },
  { href: "https://x.com", label: "X (Twitter)", Icon: SocialX },
] as const;

export function ContactSocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <p className="w-full text-xs font-bold uppercase tracking-widest text-on-surface-variant md:w-auto md:pr-2">
        Sosyal medya
      </p>
      <div className="flex gap-2">
        {items.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline-variant/20 bg-white text-accent shadow-sm transition-all hover:border-accent/40 hover:bg-accent hover:text-white"
            aria-label={label}
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  );
}
