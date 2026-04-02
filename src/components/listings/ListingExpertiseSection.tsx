import type { VehicleDamageLevel } from "@/components/ui/VehicleCard";

const LEVEL_ORDER: VehicleDamageLevel[] = ["light", "medium", "heavy"];

const LEVEL_LABEL: Record<VehicleDamageLevel, string> = {
  light: "Az",
  medium: "Orta",
  heavy: "Ağır",
};

const LEVEL_BAR: Record<VehicleDamageLevel, string> = {
  light: "bg-primary",
  medium: "bg-secondary",
  heavy: "bg-red-600",
};

export type ExpertiseRow = { name: string; level: VehicleDamageLevel };

export type ListingExpertiseSectionProps = {
  regions: ExpertiseRow[];
  damagedParts: string[];
};

export function ListingExpertiseSection({
  regions,
  damagedParts,
}: ListingExpertiseSectionProps) {
  return (
    <section className="space-y-6 rounded-2xl border border-outline-variant/15 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-on-surface sm:text-2xl">
        Ekspertiz & Hasar Durumu
      </h2>
      <div className="overflow-hidden rounded-xl border border-outline-variant/20">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-outline-variant/25 bg-surface-alt/80">
              <th className="px-4 py-3 font-bold text-on-surface sm:px-5">
                Bölge
              </th>
              <th className="px-4 py-3 font-bold text-on-surface sm:px-5">
                Hasar şiddeti
              </th>
            </tr>
          </thead>
          <tbody>
            {regions.map((row) => (
              <tr
                key={row.name}
                className="border-b border-outline-variant/15 last:border-b-0"
              >
                <td className="px-4 py-4 align-middle font-medium text-on-surface sm:px-5">
                  {row.name}
                </td>
                <td className="px-4 py-4 sm:px-5">
                  <div className="flex max-w-md gap-1.5">
                    {LEVEL_ORDER.map((lvl) => {
                      const on = row.level === lvl;
                      return (
                        <div
                          key={lvl}
                          className="flex min-w-0 flex-1 flex-col gap-1.5"
                        >
                          <span
                            className={`text-center text-[10px] font-bold uppercase tracking-wide ${
                              on
                                ? "text-on-surface"
                                : "text-outline opacity-70"
                            }`}
                          >
                            {LEVEL_LABEL[lvl]}
                          </span>
                          <div
                            className={`h-2.5 rounded-full transition-all ${
                              on
                                ? `${LEVEL_BAR[lvl]} shadow-sm`
                                : "bg-outline-variant/35"
                            }`}
                            title={LEVEL_LABEL[lvl]}
                          />
                        </div>
                      );
                    })}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">
          Hasarlı bölgeler (özet)
        </h3>
        <ul className="space-y-2.5 text-base leading-relaxed text-on-surface-variant">
          {damagedParts.map((line) => (
            <li key={line} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
