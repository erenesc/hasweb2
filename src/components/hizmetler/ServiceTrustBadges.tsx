import { Banknote, Clock, Shield } from "lucide-react";

const badges = [
  { Icon: Clock, label: "7/24 Hizmet" },
  { Icon: Shield, label: "Sigortalı Taşıma" },
  { Icon: Banknote, label: "Anında Ödeme" },
] as const;

export function ServiceTrustBadges() {
  return (
    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
        Güven
      </p>
      <ul className="space-y-3">
        {badges.map(({ Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 text-sm font-semibold text-on-surface"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
