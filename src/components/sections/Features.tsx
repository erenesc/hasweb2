import { BadgePercent, Banknote, FileCheck, Truck } from "lucide-react";

const features = [
  {
    icon: BadgePercent,
    title: "En İyi Fiyat Garantisi",
    description:
      "Güncel piyasa verileri ve ekspertiz sonuçlarına dayanarak rekabetçi ve şeffaf teklif sunarız; gizli kesinti yoktur.",
  },
  {
    icon: Banknote,
    title: "Anında Nakit Ödeme",
    description:
      "Satış ve devir işlemleri tamamlandığında ödemeniz hızlıca hesabınıza aktarılır; süreç boyunca net tarih ve tutar bilgisi alırsınız.",
  },
  {
    icon: Truck,
    title: "Ücretsiz Çekici Hizmeti",
    description:
      "Anlaşmalı çekici ağımızla aracınızı güvenle lokasyonumuza taşıyoruz; uygun koşullarda nakliye ücreti tarafımızdan karşılanır.",
  },
  {
    icon: FileCheck,
    title: "Resmi İşlemler Bizden",
    description:
      "Noter, tramer ve satış evraklarında yanınızdayız; bürokrasiyi sizin adınıza koordine eder, zaman kazandırırız.",
  },
] as const;

export function Features() {
  return (
    <section
      className="border-t border-slate-100 bg-white py-16 md:py-20"
      aria-labelledby="features-heading"
    >
      <div className="container">
        <h2 id="features-heading" className="sr-only">
          Avantajlarımız
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-6 shadow-sm transition-shadow hover:shadow-md md:p-7"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-on-surface md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
