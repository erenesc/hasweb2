export type BlogCategory =
  | "Rehber"
  | "Sektör Haberleri"
  | "Mevzuat"
  | "Teknik Bilgiler"
  | "Kurumsal"
  | "Hasarlı Araç Alımı";

/** Zengin makale gövdesi; yoksa `content` üzerinden otomatik üretilir. */
export type ArticleBlock =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "blockquote"; text: string }
  | { type: "figure"; src: string; alt: string; caption: string }
  | { type: "callout"; title: string; body: string };

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  imageUrl: string;
  /** ISO tarih */
  publishedAt: string;
  readMinutes: number;
  /** Detay sayfası gövdesi (paragraflar) */
  content: string[];
  /** İsteğe bağlı zengin bloklar — tanımlıysa detay sayfasında bunlar kullanılır */
  blocks?: ArticleBlock[];
};

const DEFAULT_AUTHOR_LABEL = "Hasarlı Araç Sat Ekibi";

export function getBlogAuthorLabel(): string {
  return DEFAULT_AUTHOR_LABEL;
}

/** `blocks` yoksa `content` + özet ile okunabilir bir gövde üretir. */
export function getArticleBlocks(post: BlogPost): ArticleBlock[] {
  if (post.blocks?.length) return post.blocks;
  const [first, ...rest] = post.content;
  const blocks: ArticleBlock[] = [
    { type: "lead", text: post.excerpt },
    { type: "h2", text: "Konuya genel bakış" },
  ];
  if (first) {
    blocks.push({ type: "p", text: first });
    blocks.push({ type: "h3", text: "Pratikte nelere dikkat edilmeli?" });
  }
  rest.forEach((para) => blocks.push({ type: "p", text: para }));
  blocks.push({
    type: "blockquote",
    text:
      "Doğru ekspertiz ve şeffaf evrak, hem alıcı hem satıcı için güvenilir bir sürecin temelidir.",
  });
  blocks.push({
    type: "callout",
    title: "Özet",
    body: `${post.category} konusunda paylaştığımız bu notlar genel bilgilendirme amaçlıdır; bireysel durumunuz için uzman görüşü almanızı öneririz.`,
  });
  return blocks;
}

/** Aynı kategoriden, mevcut yazı hariç en fazla `limit` öneri. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = BLOG_POSTS.find((p) => p.slug === slug);
  if (!current) return [];
  const sameCat = BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const rest = BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  const merged = [...sameCat, ...rest];
  return merged.slice(0, limit);
}

/** Önce en güncel / öne çıkan — ilk öğe featured */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "2026-ikinci-el-hasarli-arac-piyasasi-bakis",
    category: "Sektör Haberleri",
    title: "2026’da İkinci El Hasarlı Araç Piyasasına Genel Bakış",
    excerpt:
      "Faiz ortamı, parça tedariki ve talep dinamiklerinin hasarlı araç fiyatlarına yansımalarını özetliyoruz.",
    imageUrl:
      "https://images.unsplash.com/photo-1486262715619-67bffe0c538b?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-03-12",
    readMinutes: 5,
    content: [
      "2026’nın ilk çeyreğinde ikinci el hasarlı araç piyasasında talep, özellikle B ve C segmentinde dengeli seyrediyor. Ekspertiz raporlarının dijitalleşmesi, alıcı ve satıcılar için fiyat şeffaflığını artırdı.",
      "Parça maliyetleri ve kur etkisi, ağır hasarlı araçlarda fiyat kırılganlığını sürdürüyor; hafif hasarlı stoklarda ise rekabetçi teklifler öne çıkıyor.",
      "Özetle, doğru ekspertiz ve net evrak ile sunulan araçlar daha hızlı dönüyor; uzun süre park halinde kalan stoklarda ise pazarlık payı genişliyor.",
    ],
    blocks: [
      {
        type: "lead",
        text: "Faiz ortamı, parça tedariki ve talep dinamiklerinin hasarlı araç fiyatlarına yansımalarını özetliyoruz.",
      },
      {
        type: "h2",
        text: "Piyasada neler değişiyor?",
      },
      {
        type: "p",
        text: "2026’nın ilk çeyreğinde ikinci el hasarlı araç piyasasında talep, özellikle B ve C segmentinde dengeli seyrediyor. Ekspertiz raporlarının dijitalleşmesi, alıcı ve satıcılar için fiyat şeffaflığını artırdı.",
      },
      {
        type: "p",
        text: "Parça maliyetleri ve kur etkisi, ağır hasarlı araçlarda fiyat kırılganlığını sürdürüyor; hafif hasarlı stoklarda ise rekabetçi teklifler öne çıkıyor.",
      },
      {
        type: "h3",
        text: "Öne çıkan başlıklar",
      },
      {
        type: "ul",
        items: [
          "Dijital ekspertiz: Raporların paylaşılabilir olması fiyat görüşmelerini hızlandırıyor.",
          "Parça maliyeti: Ağır hasarlı araçlarda onarım bütçesi fiyatı doğrudan etkiliyor.",
          "Stok süresi: Uzun süre satılamayan araçlarda pazarlık payı artabiliyor.",
        ],
      },
      {
        type: "figure",
        src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
        alt: "İkinci el araç incelemesi",
        caption:
          "Örnek görsel: Ekspertiz ve görünür hasar kayıtları, doğru fiyat bandı için birlikte yorumlanmalıdır.",
      },
      {
        type: "p",
        text: "Özetle, doğru ekspertiz ve net evrak ile sunulan araçlar daha hızlı dönüyor; uzun süre park halinde kalan stoklarda ise pazarlık payı genişliyor.",
      },
      {
        type: "blockquote",
        text: "Şeffaf rapor ve net evrak, hem alıcı hem satıcı için güvenilir sürecin temelidir.",
      },
      {
        type: "callout",
        title: "Piyasa notu",
        body: "Bu yazı genel piyasa gözlemlerini özetler; teklif ve değerleme için aracınızın güncel durumu ayrıca değerlendirilir.",
      },
    ],
  },
  {
    slug: "hasar-kaydi-degeri-nasil-etkiler",
    category: "Rehber",
    title: "Hasar Kaydı Aracınızın Değerini Nasıl Etkiler?",
    excerpt:
      "Tramer kaydı, değişen parça ve boyalı bölgelerin fiyat oluşumuna etkisini sade bir dille inceliyoruz.",
    imageUrl:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-03-08",
    readMinutes: 6,
    content: [
      "Hasar kaydı tek başına fiyatı belirlemez; hasarın bölgesi, boyutu ve onarım kalitesi birlikte değerlendirilir.",
      "Çıkma parça ile yapılmış ekonomik onarımlar ile orijinal parça kullanılan işlemler arasında değer farkı doğabilir.",
      "Satış öncesi güncel ekspertiz raporu almak, beklenti yönetimi ve doğru fiyatlandırma için kritiktir.",
    ],
  },
  {
    slug: "vekaleten-arac-satisi-mevzuat",
    category: "Mevzuat",
    title: "Vekâleten Araç Satışında Bilmeniz Gerekenler",
    excerpt:
      "Noter vekâleti, süreler ve sık yapılan hatalar hakkında özet bir mevzuat rehberi.",
    imageUrl:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-03-01",
    readMinutes: 7,
    content: [
      "Vekâletname ile satış mümkündür; yetki kapsamı ve süresi noterde net tanımlanmalıdır.",
      "Araç mülkiyeti ve rehin durumu satış öncesi kontrol edilir; vekâlet sahibinin kimlik bilgileri güncel olmalıdır.",
      "İşlem sonrası devir ve ödeme adımları sözleşmede yazılı olmalıdır.",
    ],
  },
  {
    slug: "kaporta-boya-ekspertizinde-dikkat",
    category: "Teknik Bilgiler",
    title: "Kaporta ve Boya Ekspertizinde Nelere Dikkat Edilmeli?",
    excerpt:
      "Ölçüm cihazları, çatlaklar ve boya kalınlığı hakkında pratik ipuçları.",
    imageUrl:
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-02-22",
    readMinutes: 4,
    content: [
      "Kaporta düzleştirme ve dolgu bölgeleri profesyonel ölçümle tespit edilebilir.",
      "Fabrika dışı boya yüzeylerinde kalınlık farkları gözlenebilir; bu durum tek başına olumsuz değildir, bağlamla yorumlanır.",
      "Cam ve far çevresi çatlakları güvenlik açısından ayrıca değerlendirilir.",
    ],
  },
  {
    slug: "hasarli-arac-aliminda-5-madde",
    category: "Hasarlı Araç Alımı",
    title: "Hasarlı Araç Alırken 5 Maddelik Kontrol Listesi",
    excerpt:
      "Hızlı ama güvenli bir ön değerlendirme için ekspertiz öncesi kontrol listesi.",
    imageUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-02-15",
    readMinutes: 5,
    content: [
      "Ruhsat, rehin ve tramer özeti ön incelemede talep edilir.",
      "Motor sesi, yağ kaçağı ve şanzıman tepkisi kısa test sürüşünde not edilir.",
      "Elektronik arıza kodları varsa raporlanır.",
      "Son olarak piyasa bandı için karşılaştırılabilir ilanlar ile ön fiyat aralığı oluşturulur.",
    ],
  },
  {
    slug: "cekici-hizmetinde-sigorta",
    category: "Teknik Bilgiler",
    title: "Çekici Hizmetinde Sigorta ve Sorumluluk",
    excerpt:
      "Taşıma sırasında sigorta kapsamı ve teslim tutanaklarının önemi.",
    imageUrl:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-02-08",
    readMinutes: 4,
    content: [
      "Profesyonel çekici hizmetlerinde taşıma sigortası geçerliliği sorulmalıdır.",
      "Yükleme ve indirme anlarında araç durumu fotoğraflanır.",
      "Teslim tutanağı iki tarafça imzalanmalıdır.",
    ],
  },
  {
    slug: "digital-atelier-guven-ilkeleri",
    category: "Kurumsal",
    title: "Digital Atelier’de Şeffaflık ve Güven İlkeleri",
    excerpt:
      "Tekliften ödemeye kadar süreçlerimizi nasıl netleştiriyoruz?",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-01-28",
    readMinutes: 3,
    content: [
      "Yazılı teklif ve sözleşme öncesi tüm masraf kalemleri paylaşılır.",
      "Müşteri temsilcisi tek numaradan süreç boyunca erişilebilir.",
      "Ödeme, devir tamamlandıktan sonra planlanan süre içinde yapılır.",
    ],
  },
  {
    slug: "yeni-yil-mtv-ve-hasarli-arac",
    category: "Mevzuat",
    title: "MTV ve Harç Güncellemeleri: Hasarlı Araç Satıcılarına Notlar",
    excerpt:
      "Yıllık vergi ve harç bildirimlerinde sık yapılan hatalar ve hatırlatmalar.",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-01-10",
    readMinutes: 5,
    content: [
      "Satış tarihi ve devir günü mali yükümlülüklerin hangi tarafa ait olduğunu etkileyebilir.",
      "E-Devlet üzerinden tramer ve borç sorguları satış öncesi yapılmalıdır.",
      "Güncel mevzuat için resmi kaynaklar esas alınmalıdır.",
    ],
  },
  {
    slug: "hibrit-ve-elektrik-hasari",
    category: "Teknik Bilgiler",
    title: "Hibrit ve Elektrikli Araçlarda Hasar Değerlendirmesi",
    excerpt:
      "Yüksek voltaj bileşenleri ve batarya sağlığı hakkında temel bilgiler.",
    imageUrl:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2025-12-20",
    readMinutes: 6,
    content: [
      "HV sistem mühürları ve uyarı etiketleri ekspertizde kontrol edilir.",
      "Batarya sağlığı tanı cihazları ile okunabildiğinde rapora eklenir.",
      "Yetkili servis dışı müdahaleler garanti koşullarını etkileyebilir.",
    ],
  },
];

/** URL parametresi — ?cat= */
export const BLOG_CATEGORY_SLUGS: Record<BlogCategory, string> = {
  "Hasarlı Araç Alımı": "hasarli-arac-alimi",
  Rehber: "rehber",
  "Sektör Haberleri": "sektor-haberleri",
  Mevzuat: "mevzuat",
  "Teknik Bilgiler": "teknik-bilgiler",
  Kurumsal: "kurumsal",
};

export const BLOG_SIDEBAR_CATEGORIES: {
  label: BlogCategory;
  href: string;
}[] = (
  [
    "Hasarlı Araç Alımı",
    "Mevzuat",
    "Teknik Bilgiler",
    "Rehber",
    "Sektör Haberleri",
  ] as BlogCategory[]
).map((label) => ({
  label,
  href: `/blog?cat=${BLOG_CATEGORY_SLUGS[label]}`,
}));

const GRID_PER_PAGE = 6;

export function getFeaturedPost(): BlogPost {
  return BLOG_POSTS[0];
}

export function getGridPosts(): BlogPost[] {
  return BLOG_POSTS.slice(1);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatBlogDate(isoDate: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
}

function filterGridByCatSlug(
  grid: BlogPost[],
  catSlug: string | null | undefined,
): BlogPost[] {
  if (!catSlug) return grid;
  const match = Object.entries(BLOG_CATEGORY_SLUGS).find(
    ([, slug]) => slug === catSlug,
  );
  if (!match) return grid;
  const category = match[0] as BlogCategory;
  return grid.filter((p) => p.category === category);
}

export function getPaginatedGridPosts(
  page: number,
  catSlug?: string | null,
): { posts: BlogPost[]; totalPages: number; currentPage: number } {
  const grid = filterGridByCatSlug(getGridPosts(), catSlug);
  const totalPages = Math.max(1, Math.ceil(grid.length / GRID_PER_PAGE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * GRID_PER_PAGE;
  const posts = grid.slice(start, start + GRID_PER_PAGE);
  return { posts, totalPages, currentPage };
}

export function getPopularPosts(limit = 5): BlogPost[] {
  return BLOG_POSTS.slice(0, limit);
}
