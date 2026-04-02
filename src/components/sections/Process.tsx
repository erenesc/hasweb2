import {
  Banknote,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Gavel,
  Upload,
} from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Aracını Yükle",
    description:
      "Birkaç fotoğraf ve teknik detayla ilanınızı birkaç dakikada oluşturun; karmaşık formlar yok.",
  },
  {
    icon: ClipboardList,
    title: "Teklif Al",
    description:
      "Uzman ekibimiz kısa sürede size şeffaf ve rekabetçi bir fiyat teklifi sunar.",
  },
  {
    icon: Gavel,
    title: "Noter İşlemleri",
    description:
      "Satış ve devir süreçlerini sizin adınıza koordine eder, resmi adımları hızlandırırız.",
  },
  {
    icon: Banknote,
    title: "Ödemeni Al",
    description:
      "İşlem onaylandığında ödemeniz güvenle hesabınıza geçer; nakit akışınız net kalır.",
  },
] as const;

export function Process() {
  return (
    <section className="bg-white py-20 text-on-surface">
      <div className="container">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#225295] md:text-sm">
            SÜREÇ NASIL İŞLER?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl md:leading-tight">
            Aracınızı Satmak İşte Bu Kadar Kolay
          </h2>
          <p className="mt-4 text-base leading-relaxed text-on-surface-variant md:text-lg">
            Karmaşık formlarla uğraşmanıza gerek yok. Sadece 4 adımda
            aracınızın değerini nakde çeviriyoruz. Sürecin her aşamasında yanınızdayız;
            şeffaflık ve hız önceliğimizdir.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <div
                key={step.title}
                className={`relative flex flex-col items-center px-2 pb-10 pt-2 text-center md:px-3 md:pb-0 lg:pr-5 ${
                  !isLast
                    ? "max-md:border-b max-md:border-dashed max-md:border-outline-variant/45 md:border-b-0 lg:border-r lg:border-outline-variant/35"
                    : ""
                } `}
              >
                {!isLast && (
                  <>
                    {/* Sadece mobil: alt alta akışta ok */}
                    <div
                      className="absolute -bottom-3 left-1/2 z-[1] flex -translate-x-1/2 items-center justify-center rounded-full border border-outline-variant/25 bg-white px-1 py-0.5 text-outline-variant/55 md:hidden"
                      aria-hidden
                    >
                      <ChevronDown className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    {/* lg+: sütunlar arası kesik çizgi + ok */}
                    <div
                      className="absolute right-0 top-1/2 z-[1] hidden h-9 w-9 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-dashed border-outline-variant/35 bg-white lg:flex"
                      aria-hidden
                    >
                      <ChevronRight
                        className="h-4 w-4 text-outline-variant/55"
                        strokeWidth={1.75}
                      />
                    </div>
                  </>
                )}

                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 shadow-sm ring-1 ring-primary/10">
                  <Icon
                    className="h-8 w-8 text-primary"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
                <h3 className="text-lg font-bold text-on-surface md:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-on-surface-variant md:text-base">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
