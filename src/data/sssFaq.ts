export type SssFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type SssFaqCategory = {
  id: string;
  title: string;
  items: SssFaqItem[];
};

export const SSS_FAQ_CATEGORIES: SssFaqCategory[] = [
  {
    id: "satis",
    title: "Satış Süreci",
    items: [
      {
        id: "satis-1",
        question: "Nasıl ilan veririm veya teklif alırım?",
        answer:
          "Web sitemizdeki ilanlar bölümünden güncel portföyü inceleyebilir veya ‘Hızlı Teklif’ formunu doldurarak aracınızın bilgilerini iletebilirsiniz. Ekibimiz kısa sürede sizi arayıp ekspertiz veya yerinde değerlendirme için randevu planlar.",
      },
      {
        id: "satis-2",
        question: "Ekspertiz nasıl yapılır, ne kadar sürer?",
        answer:
          "Ekspertiz; gövde, mekanik ve elektronik kontrolleri içeren yapılandırılmış bir liste ile yapılır. Yerinde veya merkezde gerçekleşebilir ve araç tipine göre yaklaşık 45–90 dakika sürer. Bulgular ve fotoğraflar rapor halinde paylaşılır.",
      },
      {
        id: "satis-3",
        question: "Teklifimi kabul etmezsem yükümlülüğüm olur mu?",
        answer:
          "Hayır. Sunulan teklif bilgilendirme amaçlıdır; onay vermediğiniz sürece herhangi bir ücret veya satış yükümlülüğü doğmaz.",
      },
      {
        id: "satis-4",
        question: "Satış için hangi evraklar gerekir?",
        answer:
          "Ruhsat, kimlik, vekâletname (gerekiyorsa), trafik tescil belgeleri ve varsa rehin/kredi bilgileri talep edilir. Eksik evrak listesi satış öncesi tarafınıza net şekilde iletilir.",
      },
    ],
  },
  {
    id: "odeme",
    title: "Ödeme ve Noter",
    items: [
      {
        id: "odeme-1",
        question: "Ödemeler nasıl yapılır?",
        answer:
          "Ödeme; banka havalesi veya sözleşmede tanımlı yöntemle, devir işlemleri tamamlandıktan sonra yapılır. Tutar ve tarih önceden yazılı olarak bildirilir.",
      },
      {
        id: "odeme-2",
        question: "Noter masrafları kime ait?",
        answer:
          "Noter ve tescil masrafları genellikle satış sözleşmesinde açıkça belirtilir. Standart uygulamamızda bu kalemler süreç başında netleştirilir; tarafınıza sürpriz çıkmaması için önceden yazılı özet sunulur.",
      },
      {
        id: "odeme-3",
        question: "Ödeme süresi ne kadar?",
        answer:
          "Devir ve teslimat tamamlandıktan sonra sözleşmede yazılı iş günü içinde ödeme yapılır. Bireysel durumlarda süre önceden mutabık kalınarak güncellenir.",
      },
      {
        id: "odeme-4",
        question: "Kredi veya rehinli araç satılabilir mi?",
        answer:
          "Evet, ancak kredi kapanışı ve rehin kaldırma süreçleri banka ile koordine edilir. Bu aşamalar satış öncesi planlanır ve size adım adım aktarılır.",
      },
    ],
  },
  {
    id: "lojistik",
    title: "Çekici ve Lojistik",
    items: [
      {
        id: "lojistik-1",
        question: "Aracım nereden alınır?",
        answer:
          "Belirttiğiniz adres (ev, iş yeri veya anlaşmalı nokta) üzerinden randevulu olarak alınır. Çekici plânı önceden saat aralığı ile paylaşılır.",
      },
      {
        id: "lojistik-2",
        question: "Çekici ücretli mi?",
        answer:
          "Kampanya ve paket koşullarına göre belirlenen mesafe dahilinde çekici ücretsiz olabilir. Özel rota, vinç veya ek mesafe gerektiren durumlarda ücret önceden tarafınıza bildirilir.",
      },
      {
        id: "lojistik-3",
        question: "Aracım çalışmıyor; yine de alınabilir mi?",
        answer:
          "Evet. Aküsü bitmiş, lastik patlamış veya hareket etmeyen araçlar için uygun çekici tipi atanır; yükleme güvenli şekilde yapılır.",
      },
      {
        id: "lojistik-4",
        question: "Türkiye’nin her yerinden alım yapılıyor mu?",
        answer:
          "Geniş bir operasyon ağıyla birçok il ve ilçede hizmet veriyoruz. Bulunduğunuz bölge için kesin plan ve süre iletişim kanallarımızdan teyit edilir.",
      },
    ],
  },
];
