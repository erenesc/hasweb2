import type { VehicleDamageLevel } from "@/components/ui/VehicleCard";

export type ListingVehicle = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  modelYear: string;
  km: string;
  price: string;
  location: string;
  damageLevel: VehicleDamageLevel;
  imageUrl: string;
  href: string;
  sold?: boolean;
};

/** İlan detay sayfası için ek alanlar */
export type ListingDetailExtras = {
  gallery: string[];
  description: string;
  fuel: string;
  transmission: string;
  expertiseRegions: { name: string; level: VehicleDamageLevel }[];
  damagedParts: string[];
};

export type ListingWithDetail = ListingVehicle & ListingDetailExtras;

const GALLERY_EXTRA: [string, string, string] = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
];

function galleryFor(main: string): string[] {
  return [main, ...GALLERY_EXTRA];
}

/** Demo verisi — API bağlandığında değiştirilecek */
export const LISTING_VEHICLES: ListingWithDetail[] = [
  {
    id: "1",
    slug: "bmw-320i-m-sport-2021",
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
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhxQl6pim_GoC41o740yat8ms3YDkYcio2MHOohJmc3ykadkMPI95wrYYhM7tvo6bT4tQyMbTScYGYmsF77tz6cqWfTpy3yEr9-3nGchjbx5EXxtJN6PKZLejVzeTIM_NKBW4sdEQ-f-J-ioKH7J2cTTW7R82RgKqK72UioI99PaOjXlTIVyCmYSOzucQPnZv_6KV5aHvF21pxOCHXoWCy7zOphSK4UZso04Z0bSGxpRXwdXtqJd1YW9nT5mo_dZVx89WeR-EuxYtg",
    ),
    fuel: "Benzin",
    transmission: "Otomatik",
    description:
      "Bakımlı, tek elden kullanılmış BMW 320i M Sport paket. Periyodik bakımları zamanında yapılmıştır. İç döşeme ve elektronik donanımlar sorunsuz çalışmaktadır. Ön bölgede hafif gövde onarımı mevcuttur; mekanik olarak test sürüşüne uygundur. Detaylı ekspertiz raporu talep edilebilir.",
    expertiseRegions: [
      { name: "Ön tampon & far grubu", level: "light" },
      { name: "Kaput & ön çamurluk", level: "light" },
      { name: "Arka kapı & bagaj", level: "medium" },
      { name: "Mekanik & şasi", level: "light" },
    ],
    damagedParts: [
      "Ön tampon — hafif çizik / lokal boya",
      "Sol ön çamurluk — park darbesi",
      "Arka sol kapı — orta seviye göçük",
    ],
  },
  {
    id: "2",
    slug: "audi-a4-avant-quattro-2019",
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
    sold: true,
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDymOlmUjBbtVYaIVXCZHJPG9EHa4KupfpsDDwVY1MuRIegS-7u6oAaaGqiOEP7e_tT7e-0RGwgzumU1vj_A0_f1hqj-RsLvqe8LfehChN8kJkJ2jbLOL4LYnhUsMjjEZd2nviPNH98SSeEyamb-50-RE80717uTr0DbzNX8YWP-vXlpP6Pb_W302LkcBmUAsJOv-icxS78w-H92PiFFHBKNMAaQENs9MBWCQH1VyxE41NR9MZkcEVPhWMxjHVUf3bBM14JFUFSIrvZ",
    ),
    fuel: "Dizel",
    transmission: "Otomatik",
    description:
      "Quattro çekişli A4 Avant. Yan ve arka bölgede daha önce onarım geçmişi bulunmaktadır. Motor ve şanzıman performansı gözlemlenmiştir. Ağır hasar kaydı için ekspertiz raporu ile birlikte değerlendirme önerilir.",
    expertiseRegions: [
      { name: "Ön panel & şasi önü", level: "heavy" },
      { name: "Yan marşpiyel & kapılar", level: "heavy" },
      { name: "Bagaj & arka tampon", level: "medium" },
      { name: "Mekanik", level: "medium" },
    ],
    damagedParts: [
      "Sağ yan taşlık — değişim geçmişi",
      "Arka tampon — çatlak onarımı",
      "Sol arka çamurluk — boyalı",
    ],
  },
  {
    id: "3",
    slug: "mercedes-c-class-coupe-2020",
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
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ksigLLhG6aaxoDCE9T4yESBD2Iv7e5qG2uLPSSygvcKf_3YcXAMzlSZcRWvFFZ9kCRZNsFK6m0kQ2gVxVz27NARW0J2e01cFM7AwFZ4LSkFDCZz-NHsf2I1vk7Lw5Nf5BPTpXal-MialPkAjV8YxqWyPMni8Wp6JEfkZibTS8z1ZPxTIgE7S6fKc0_z2xX4Pp88jCquu-iLfJ9ohiWtWynCOQSifjg1lRLi3MTcOOKbgIpVel2U8JqkkPrHThuYXIMH1eTir7NYG",
    ),
    fuel: "Benzin",
    transmission: "Otomatik",
    description:
      "Coupe gövde, AMG iç trim detayları. Orta seviye gövde işlemleri yapılmış; cam tavan ve multimedya sistemi çalışır durumdadır. Tramer kaydı ve ekspertiz için iletişime geçebilirsiniz.",
    expertiseRegions: [
      { name: "Tavan & cam hatları", level: "medium" },
      { name: "Ön çamurluk & kaput", level: "medium" },
      { name: "Arka çeyrek panel", level: "light" },
      { name: "İç mekân & elektrik", level: "light" },
    ],
    damagedParts: [
      "Kaput — boyalı",
      "Ön tampon — değişen parça",
      "Sağ ön far — ayar / sızdırmazlık kontrolü önerilir",
    ],
  },
  {
    id: "4",
    slug: "volvo-xc60-recharge-2022",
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
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVdCL7Af7TDIUMLgvamvkDdcNJiNqfdKP11-QLuCvYKbjn3GrvVxPBZ18Zp9Qoq3LGMm49syvvZdgs9EYFhePyB-hpEu3S4GmT7U8Ow_0vSvptgqksnooEUWRQl-R4NquFdzpVymXqHotMOTvVKGnA27BzekY1fnZHqh_5NFiqg8i0LQWTYr355LR3nHiPZBiDd0VXbKGPOeOGDsaPqEA4O4w_MJHPydQHh6hJRqakCOfydgaCQsBYCUMRJwRTxGuEG2ouD3PFXBJE",
    ),
    fuel: "Hibrit (Plug-in)",
    transmission: "Otomatik",
    description:
      "Düşük kilometreli XC60 Recharge. Batarya sağlığı ve şarj donanımı kontrol edilmiştir. Gövde de hafif hasarlar mevcut; güvenlik sistemleri aktif.",
    expertiseRegions: [
      { name: "Ön & arka tampon", level: "light" },
      { name: "Kapılar & eşikler", level: "light" },
      { name: "Batarya & yüksek voltaj", level: "light" },
      { name: "Süspansiyon", level: "medium" },
    ],
    damagedParts: [
      "Arka tampon — lokal boya",
      "Sağ arka kapı — hafif çizik",
    ],
  },
  {
    id: "5",
    slug: "vw-passat-16-tdi-2018",
    brand: "Volkswagen",
    model: "Passat 1.6 TDI",
    modelYear: "2018",
    km: "142.000 km",
    price: "685.000 ₺",
    location: "Antalya",
    damageLevel: "medium",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhxQl6pim_GoC41o740yat8ms3YDkYcio2MHOohJmc3ykadkMPI95wrYYhM7tvo6bT4tQyMbTScYGYmsF77tz6cqWfTpy3yEr9-3nGchjbx5EXxtJN6PKZLejVzeTIM_NKBW4sdEQ-f-J-ioKH7J2cTTW7R82RgKqK72UioI99PaOjXlTIVyCmYSOzucQPnZv_6KV5aHvF21pxOCHXoWCy7zOphSK4UZso04Z0bSGxpRXwdXtqJd1YW9nT5mo_dZVx89WeR-EuxYtg",
    href: "/ilanlar/vw-passat-16-tdi-2018",
    sold: true,
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhxQl6pim_GoC41o740yat8ms3YDkYcio2MHOohJmc3ykadkMPI95wrYYhM7tvo6bT4tQyMbTScYGYmsF77tz6cqWfTpy3yEr9-3nGchjbx5EXxtJN6PKZLejVzeTIM_NKBW4sdEQ-f-J-ioKH7J2cTTW7R82RgKqK72UioI99PaOjXlTIVyCmYSOzucQPnZv_6KV5aHvF21pxOCHXoWCy7zOphSK4UZso04Z0bSGxpRXwdXtqJd1YW9nT5mo_dZVx89WeR-EuxYtg",
    ),
    fuel: "Dizel",
    transmission: "DSG",
    description:
      "Yüksek kilometreli, düzenli servis görmüş Passat. Orta seviye gövde onarımları ve kullanım izleri bulunur. Yakıt ekonomisi ve konfor odaklı alıcılar için değerlendirilebilir.",
    expertiseRegions: [
      { name: "Ön mask & radyatör", level: "medium" },
      { name: "Kapılar", level: "medium" },
      { name: "Bagaj kapağı", level: "light" },
      { name: "Motor & DSG", level: "medium" },
    ],
    damagedParts: [
      "Ön tampon — değişen",
      "Sol ön kapı — boyalı",
      "DSG — periyodik bakım önerisi",
    ],
  },
  {
    id: "6",
    slug: "toyota-corolla-hybrid-2023",
    brand: "Toyota",
    model: "Corolla Hybrid",
    modelYear: "2023",
    km: "12.400 km",
    price: "1.180.000 ₺",
    location: "İstanbul",
    damageLevel: "light",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDymOlmUjBbtVYaIVXCZHJPG9EHa4KupfpsDDwVY1MuRIegS-7u6oAaaGqiOEP7e_tT7e-0RGwgzumU1vj_A0_f1hqj-RsLvqe8LfehChN8kJkJ2jbLOL4LYnhUsMjjEZd2nviPNH98SSeEyamb-50-RE80717uTr0DbzNX8YWP-vXlpP6Pb_W302LkcBmUAsJOv-icxS78w-H92PiFFHBKNMAaQENs9MBWCQH1VyxE41NR9MZkcEVPhWMxjHVUf3bBM14JFUFSIrvZ",
    href: "/ilanlar/toyota-corolla-hybrid-2023",
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDymOlmUjBbtVYaIVXCZHJPG9EHa4KupfpsDDwVY1MuRIegS-7u6oAaaGqiOEP7e_tT7e-0RGwgzumU1vj_A0_f1hqj-RsLvqe8LfehChN8kJkJ2jbLOL4LYnhUsMjjEZd2nviPNH98SSeEyamb-50-RE80717uTr0DbzNX8YWP-vXlpP6Pb_W302LkcBmUAsJOv-icxS78w-H92PiFFHBKNMAaQENs9MBWCQH1VyxE41NR9MZkcEVPhWMxjHVUf3bBM14JFUFSIrvZ",
    ),
    fuel: "Hibrit",
    transmission: "e-CVT",
    description:
      "Az kullanılmış Corolla Hybrid. Hibrit batarya garanti kapsamı için tarih bilgisi paylaşılabilir. Gövde olarak genel olarak temiz; sadece park sırası hafif temaslar mevcut.",
    expertiseRegions: [
      { name: "Ön & arka tampon", level: "light" },
      { name: "Tavan & bagaj", level: "light" },
      { name: "Hibrit sistem", level: "light" },
      { name: "Fren & lastik", level: "light" },
    ],
    damagedParts: [
      "Arka tampon — mikro çizik",
      "Sol dikiz aynası kapağı — çatlak",
    ],
  },
  {
    id: "7",
    slug: "renault-megane-sedan-2017",
    brand: "Renault",
    model: "Megane Sedan",
    modelYear: "2017",
    km: "156.000 km",
    price: "425.000 ₺",
    location: "Kocaeli",
    damageLevel: "heavy",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ksigLLhG6aaxoDCE9T4yESBD2Iv7e5qG2uLPSSygvcKf_3YcXAMzlSZcRWvFFZ9kCRZNsFK6m0kQ2gVxVz27NARW0J2e01cFM7AwFZ4LSkFDCZz-NHsf2I1vk7Lw5Nf5BPTpXal-MialPkAjV8YxqWyPMni8Wp6JEfkZibTS8z1ZPxTIgE7S6fKc0_z2xX4Pp88jCquu-iLfJ9ohiWtWynCOQSifjg1lRLi3MTcOOKbgIpVel2U8JqkkPrHThuYXIMH1eTir7NYG",
    href: "/ilanlar/renault-megane-sedan-2017",
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ksigLLhG6aaxoDCE9T4yESBD2Iv7e5qG2uLPSSygvcKf_3YcXAMzlSZcRWvFFZ9kCRZNsFK6m0kQ2gVxVz27NARW0J2e01cFM7AwFZ4LSkFDCZz-NHsf2I1vk7Lw5Nf5BPTpXal-MialPkAjV8YxqWyPMni8Wp6JEfkZibTS8z1ZPxTIgE7S6fKc0_z2xX4Pp88jCquu-iLfJ9ohiWtWynCOQSifjg1lRLi3MTcOOKbgIpVel2U8JqkkPrHThuYXIMH1eTir7NYG",
    ),
    fuel: "Benzin",
    transmission: "Manuel",
    description:
      "Ekonomik segment sedan. Ön ve yan bölgede kapsamlı onarım geçmişi bulunmaktadır. Proje araç veya yedek parça odaklı değerlendirme için uygundur.",
    expertiseRegions: [
      { name: "Ön şasi & süspansiyon", level: "heavy" },
      { name: "Yan direk & kapı", level: "heavy" },
      { name: "Arka panel", level: "medium" },
      { name: "Motor", level: "medium" },
    ],
    damagedParts: [
      "Ön panel — kaynak / düzeltme",
      "Sol ön kapı — değişen",
      "Tavan — boyalı",
    ],
  },
  {
    id: "8",
    slug: "peugeot-3008-gt-line-2020",
    brand: "Peugeot",
    model: "3008 GT Line",
    modelYear: "2020",
    km: "89.200 km",
    price: "925.000 ₺",
    location: "Ankara",
    damageLevel: "medium",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVdCL7Af7TDIUMLgvamvkDdcNJiNqfdKP11-QLuCvYKbjn3GrvVxPBZ18Zp9Qoq3LGMm49syvvZdgs9EYFhePyB-hpEu3S4GmT7U8Ow_0vSvptgqksnooEUWRQl-R4NquFdzpVymXqHotMOTvVKGnA27BzekY1fnZHqh_5NFiqg8i0LQWTYr355LR3nHiPZBiDd0VXbKGPOeOGDsaPqEA4O4w_MJHPydQHh6hJRqakCOfydgaCQsBYCUMRJwRTxGuEG2ouD3PFXBJE",
    href: "/ilanlar/peugeot-3008-gt-line-2020",
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVdCL7Af7TDIUMLgvamvkDdcNJiNqfdKP11-QLuCvYKbjn3GrvVxPBZ18Zp9Qoq3LGMm49syvvZdgs9EYFhePyB-hpEu3S4GmT7U8Ow_0vSvptgqksnooEUWRQl-R4NquFdzpVymXqHotMOTvVKGnA27BzekY1fnZHqh_5NFiqg8i0LQWTYr355LR3nHiPZBiDd0VXbKGPOeOGDsaPqEA4O4w_MJHPydQHh6hJRqakCOfydgaCQsBYCUMRJwRTxGuEG2ouD3PFXBJE",
    ),
    fuel: "Dizel",
    transmission: "Otomatik",
    description:
      "SUV kullanım konforu sunan 3008 GT Line. Gövdede orta seviye hasar/onarım izleri vardır. i-Cockpit ve güvenlik paketleri çalışır durumdadır.",
    expertiseRegions: [
      { name: "Ön tampon & radar", level: "medium" },
      { name: "Kaput & ön cam", level: "medium" },
      { name: "Arka kapı & çeyrek", level: "light" },
      { name: "DPF & motor", level: "medium" },
    ],
    damagedParts: [
      "Kaput — boyalı",
      "Ön cam — değişen",
      "Sağ arka çamurluk — göçük onarımı",
    ],
  },
  {
    id: "9",
    slug: "ford-focus-ecoboost-2019",
    brand: "Ford",
    model: "Focus 1.5 EcoBoost",
    modelYear: "2019",
    km: "98.600 km",
    price: "720.000 ₺",
    location: "İzmir",
    damageLevel: "light",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhxQl6pim_GoC41o740yat8ms3YDkYcio2MHOohJmc3ykadkMPI95wrYYhM7tvo6bT4tQyMbTScYGYmsF77tz6cqWfTpy3yEr9-3nGchjbx5EXxtJN6PKZLejVzeTIM_NKBW4sdEQ-f-J-ioKH7J2cTTW7R82RgKqK72UioI99PaOjXlTIVyCmYSOzucQPnZv_6KV5aHvF21pxOCHXoWCy7zOphSK4UZso04Z0bSGxpRXwdXtqJd1YW9nT5mo_dZVx89WeR-EuxYtg",
    href: "/ilanlar/ford-focus-ecoboost-2019",
    gallery: galleryFor(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhxQl6pim_GoC41o740yat8ms3YDkYcio2MHOohJmc3ykadkMPI95wrYYhM7tvo6bT4tQyMbTScYGYmsF77tz6cqWfTpy3yEr9-3nGchjbx5EXxtJN6PKZLejVzeTIM_NKBW4sdEQ-f-J-ioKH7J2cTTW7R82RgKqK72UioI99PaOjXlTIVyCmYSOzucQPnZv_6KV5aHvF21pxOCHXoWCy7zOphSK4UZso04Z0bSGxpRXwdXtqJd1YW9nT5mo_dZVx89WeR-EuxYtg",
    ),
    fuel: "Benzin",
    transmission: "Otomatik",
    description:
      "EcoBoost motorlu Focus hatchback. Hafif gövde işlemleri dışında mekanik olarak stabil performans göstermektedir. Şehir içi kullanım için ideal kilometre bandı.",
    expertiseRegions: [
      { name: "Ön tampon", level: "light" },
      { name: "Kaput & ön çamurluk", level: "light" },
      { name: "Arka tampon", level: "light" },
      { name: "Turbo & soğutma", level: "light" },
    ],
    damagedParts: [
      "Ön tampon — lokal boya",
      "Sol arka kapı — hafif çizik",
    ],
  },
];

export const LISTING_TOTAL_COUNT = 124;

export function getListingBySlug(slug: string): ListingWithDetail | undefined {
  return LISTING_VEHICLES.find((v) => v.slug === slug);
}

export function getSimilarListings(
  currentId: string,
  limit = 4,
): ListingWithDetail[] {
  const current = LISTING_VEHICLES.find((v) => v.id === currentId);
  const others = LISTING_VEHICLES.filter((v) => v.id !== currentId);
  const scored = [...others].sort((a, b) => {
    const aMatch =
      current && a.damageLevel === current.damageLevel ? 1 : 0;
    const bMatch =
      current && b.damageLevel === current.damageLevel ? 1 : 0;
    if (aMatch !== bMatch) return bMatch - aMatch;
    return (a.sold ? 1 : 0) - (b.sold ? 1 : 0);
  });
  return scored.slice(0, limit);
}
