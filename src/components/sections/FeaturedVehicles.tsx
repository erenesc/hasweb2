import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  VehicleCard,
  type VehicleDamageLevel,
} from "@/components/ui/VehicleCard";

type VehicleMock = {
  id: string;
  brand: string;
  model: string;
  modelYear: string;
  km: string;
  price: string;
  location: string;
  damageLevel: VehicleDamageLevel;
  imageUrl: string;
  href: string;
};

const vehicles: VehicleMock[] = [
  {
    id: "1",
    brand: "BMW 3 Series",
    model: "320i Sedan M Sport",
    modelYear: "2021",
    km: "72.400 km",
    price: "1.250.000 ₺",
    location: "İstanbul",
    damageLevel: "light",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhxQl6pim_GoC41o740yat8ms3YDkYcio2MHOohJmc3ykadkMPI95wrYYhM7tvo6bT4tQyMbTScYGYmsF77tz6cqWfTpy3yEr9-3nGchjbx5EXxtJN6PKZLejVzeTIM_NKBW4sdEQ-f-J-ioKH7J2cTTW7R82RgKqK72UioI99PaOjXlTIVyCmYSOzucQPnZv_6KV5aHvF21pxOCHXoWCy7zOphSK4UZso04Z0bSGxpRXwdXtqJd1YW9nT5mo_dZVx89WeR-EuxYtg",
    href: "/ilanlar/bmw-320i-m-sport-2021",
  },
  {
    id: "2",
    brand: "Audi A4",
    model: "Avant Quattro",
    modelYear: "2019",
    km: "118.200 km",
    price: "890.000 ₺",
    location: "Ankara",
    damageLevel: "heavy",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDymOlmUjBbtVYaIVXCZHJPG9EHa4KupfpsDDwVY1MuRIegS-7u6oAaaGqiOEP7e_tT7e-0RGwgzumU1vj_A0_f1hqj-RsLvqe8LfehChN8kJkJ2jbLOL4LYnhUsMjjEZd2nviPNH98SSeEyamb-50-RE80717uTr0DbzNX8YWP-vXlpP6Pb_W302LkcBmUAsJOv-icxS78w-H92PiFFHBKNMAaQENs9MBWCQH1VyxE41NR9MZkcEVPhWMxjHVUf3bBM14JFUFSIrvZ",
    href: "/ilanlar/audi-a4-avant-quattro-2019",
  },
  {
    id: "3",
    brand: "Mercedes-Benz",
    model: "C-Class Coupe",
    modelYear: "2020",
    km: "64.800 km",
    price: "1.420.000 ₺",
    location: "İzmir",
    damageLevel: "medium",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ksigLLhG6aaxoDCE9T4yESBD2Iv7e5qG2uLPSSygvcKf_3YcXAMzlSZcRWvFFZ9kCRZNsFK6m0kQ2gVxVz27NARW0J2e01cFM7AwFZ4LSkFDCZz-NHsf2I1vk7Lw5Nf5BPTpXal-MialPkAjV8YxqWyPMni8Wp6JEfkZibTS8z1ZPxTIgE7S6fKc0_z2xX4Pp88jCquu-iLfJ9ohiWtWynCOQSifjg1lRLi3MTcOOKbgIpVel2U8JqkkPrHThuYXIMH1eTir7NYG",
    href: "/ilanlar/mercedes-c-class-coupe-2020",
  },
  {
    id: "4",
    brand: "Volvo XC60",
    model: "Recharge Inscription",
    modelYear: "2022",
    km: "38.500 km",
    price: "2.100.000 ₺",
    location: "Bursa",
    damageLevel: "light",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVdCL7Af7TDIUMLgvamvkDdcNJiNqfdKP11-QLuCvYKbjn3GrvVxPBZ18Zp9Qoq3LGMm49syvvZdgs9EYFhePyB-hpEu3S4GmT7U8Ow_0vSvptgqksnooEUWRQl-R4NquFdzpVymXqHotMOTvVKGnA27BzekY1fnZHqh_5NFiqg8i0LQWTYr355LR3nHiPZBiDd0VXbKGPOeOGDsaPqEA4O4w_MJHPydQHh6hJRqakCOfydgaCQsBYCUMRJwRTxGuEG2ouD3PFXBJE",
    href: "/ilanlar/volvo-xc60-recharge-2022",
  },
];

export function FeaturedVehicles() {
  return (
    <section className="bg-slate-50 py-20 text-on-surface">
      <div className="container">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.3em] text-secondary md:text-sm">
              Portföyümüz
            </p>
            <h2 className="text-3xl font-extrabold tracking-tighter md:text-4xl">
              Güncel İlanlar
            </h2>
          </div>
          <Link
            href="/ilanlar"
            className="group inline-flex shrink-0 items-center gap-2 text-base font-bold text-primary transition-all hover:gap-3"
          >
            Tüm İlanları Gör
            <ArrowRight
              className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v) => (
            <VehicleCard
              key={v.id}
              brand={v.brand}
              model={v.model}
              modelYear={v.modelYear}
              km={v.km}
              price={v.price}
              location={v.location}
              imageUrl={v.imageUrl}
              damageLevel={v.damageLevel}
              href={v.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
