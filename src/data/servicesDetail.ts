import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  ClipboardCheck,
  Headphones,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";

export type ServiceProcessStep = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

export type ServiceFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type ServiceDetail = {
  slug: string;
  /** H1 — tam başlık */
  pageTitle: string;
  /** Breadcrumb’ta kısa isim */
  breadcrumbLabel: string;
  metaDescription: string;
  bannerImage: string;
  bannerAlt: string;
  mainImage: string;
  mainImageAlt: string;
  headerDescription: string;
  paragraphs: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaqItem[];
};

/** İletişim — hizmet detay sidebar */
export const SERVICE_CONTACT_TEL = "+905551234567";
export const SERVICE_CONTACT_DISPLAY = "0555 123 45 67";
export const SERVICE_WHATSAPP_URL = "https://wa.me/905551234567";

export const SERVICES_DETAIL: ServiceDetail[] = [
  {
    slug: "hasarli-arac-alimi",
    pageTitle: "Hasarlı Araç Alımı ve Nakit Ödeme",
    breadcrumbLabel: "Hasarlı Araç Alımı",
    metaDescription:
      "Hasarlı aracınızı ekspertiz sonrası değerinde, anında nakit ödeme ile satın alıyoruz. Risk ve operasyonu üstleniyoruz.",
    bannerImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80",
    bannerAlt: "Profesyonel araç alım süreci",
    mainImage:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1400&q=80",
    mainImageAlt: "Nakit ödeme ve araç teslimi",
    headerDescription:
      "Şeffaf ekspertiz, net teklif ve sözleşme sonrası hızlı ödeme ile hasarlı aracınızı güvenle satın.",
    paragraphs: [
      "Hasarlı araç alımında önceliğimiz; aracınızın gerçek piyasa değerini objektif kriterlerle belirlemek ve süreci tek merkezden, yasal çerçevede yönetmektir. Ön inceleme ve ekspertiz sonrası size yazılı teklif sunar, onayınızla birlikte devir ve ödeme adımlarını planlarız.",
      "Çekici koordinasyonu, ekspertiz raporu ve sigorta/evrak süreçlerinde yaşanabilecek belirsizlikleri ekibimiz üstlenir. Böylece siz yalnızca karar verirsiniz; operasyonel yükü bizimle minimize edersiniz.",
      "Nakit ödeme veya sözleşmede tanımlı ödeme yöntemi ile, devir tamamlandığında ödemenizi güvenli şekilde alırsınız. Tüm araç tipleri ve hasar seviyeleri için ayrı değerlendirme yapılır; gizli ücret veya sürpriz kesinti politikamız yoktur.",
    ],
    processSteps: [
      {
        title: "Ön başvuru ve randevu",
        description:
          "Telefon veya form ile talebinizi iletin; aracınız ve konumunuz için uygun randevu veya çekici planlaması yapalım.",
        Icon: CalendarClock,
      },
      {
        title: "Yerinde veya merkez ekspertiz",
        description:
          "Hasar kapsamı ve mekanik durum uzman ekibimizce incelenir; teklif net ve tek seferde paylaşılır.",
        Icon: ClipboardCheck,
      },
      {
        title: "Sözleşme ve devir",
        description:
          "Mutabakat sonrası satış sözleşmesi ve trafik/vekâlet işlemleri tarafımızdan koordine edilir.",
        Icon: ShieldCheck,
      },
      {
        title: "Ödeme ve teslim",
        description:
          "Devir tamamlandığında ödemeniz hesabınıza veya nakit olarak planlandığı şekilde yapılır.",
        Icon: Wallet,
      },
    ],
    faqs: [
      {
        id: "1",
        question: "Teklif ücretli mi, vazgeçebilir miyim?",
        answer:
          "Ön ekspertiz ve teklif sürecimiz ücretsizdir. Teklifi beğenmezseniz hiçbir yükümlülük altına girmezsiniz.",
      },
      {
        id: "2",
        question: "Ağır hasarlı araçları da alıyor musunuz?",
        answer:
          "Evet. Her araç ayrı değerlendirilir; ağır hasar ve tramer kayıtlı araçlar için de uygun koşullarda teklif sunulabilir.",
      },
      {
        id: "3",
        question: "Ödeme ne zaman yapılır?",
        answer:
          "Satış ve devir işlemleri tamamlandıktan sonra sözleşmede yazılı süre içinde ödemeniz gerçekleştirilir.",
      },
      {
        id: "4",
        question: "Aracı getirmek zorunda mıyım?",
        answer:
          "İhtiyaca göre yerinde ekspertiz veya ücretsiz çekici ile aracı merkezimize alma seçenekleri sunuyoruz.",
      },
    ],
  },
  {
    slug: "ekspertiz-analiz",
    pageTitle: "Ekspertiz ve Profesyonel Analiz Hizmeti",
    breadcrumbLabel: "Ekspertiz & Analiz",
    metaDescription:
      "Tablet ve ölçüm ekipmanlarıyla sahada ekspertiz; hasar kapsamı ve piyasa değeri analizi ile şeffaf rapor.",
    bannerImage:
      "https://images.unsplash.com/photo-1581092160562-40aa08f78845?auto=format&fit=crop&w=1920&q=80",
    bannerAlt: "Ekspertiz ve analiz",
    mainImage:
      "https://images.unsplash.com/photo-1625047509168-a1396ee98565?auto=format&fit=crop&w=1400&q=80",
    mainImageAlt: "Uzman araç incelemesi",
    headerDescription:
      "Dijital kayıt, fotoğraf ve ölçümle desteklenen ekspertiz ile aracınızın durumunu net şekilde bilirsiniz.",
    paragraphs: [
      "Ekspertiz hizmetimiz; gövde, mekanik, elektronik ve güvenlik sistemlerini kapsayan yapılandırılmış bir kontrol listesi üzerinden yürütülür. Sahada çekilen görseller ve ölçümler raporunuza işlenir; böylece alım-satım veya sigorta süreçlerinde tek bir referans belgeniz olur.",
      "Piyasa değeri analizi tarafında, benzer araç verileri ve hasar düzeltme maliyetleri dikkate alınarak gerçekçi bir değer bandı sunulur. Amacımız hem alıcı hem satıcı için şeffaf bir tablo oluşturmaktır.",
      "İsterseniz yalnızca ekspertiz raporu alabilir, isterseniz rapor sonrası teklif sürecimize devam edebilirsiniz. Tüm bulgular sizinle paylaşılır; teknik terimler sade dil ile özetlenir.",
    ],
    processSteps: [
      {
        title: "Randevu ve ön bilgi",
        description:
          "Araç tipi ve konumunuza göre yerinde veya merkezde inceleme için saat planlanır.",
        Icon: Headphones,
      },
      {
        title: "Detaylı inceleme",
        description:
          "Gövde, mekanik ve elektronik kontroller; gerekirse lift altı ölçüm ve test sürüşü.",
        Icon: ClipboardCheck,
      },
      {
        title: "Rapor ve değer analizi",
        description:
          "Bulgular ve fotoğraflarla rapor; piyasa değeri ve onarım tahmini özetlenir.",
        Icon: MapPin,
      },
      {
        title: "Sunum ve danışmanlık",
        description:
          "Raporu birlikte gözden geçirir; sonraki adımlar (satış, onarım, sigorta) için yönlendirme yaparız.",
        Icon: Phone,
      },
    ],
    faqs: [
      {
        id: "1",
        question: "Ekspertiz ne kadar sürer?",
        answer:
          "Araç tipine göre yaklaşık 45–90 dakika sürer; yoğunlukta değişebilir.",
      },
      {
        id: "2",
        question: "Rapor dijital mi teslim edilir?",
        answer:
          "Evet, PDF rapor e-posta ile paylaşılır; isterseniz çıktı da sunulabilir.",
      },
      {
        id: "3",
        question: "Sadece ekspertiz alabilir miyim?",
        answer:
          "Evet. Ekspertiz ve analiz hizmeti satış zorunluluğu olmadan sunulabilir.",
      },
      {
        id: "4",
        question: "Hangi illerde yerinde ekspertiz var?",
        answer:
          "Operasyon takvimine göre büyük şehirlerde yerinde hizmet; diğer ilçeler için merkez randevusu veya çekici planlaması yapılabilir.",
      },
    ],
  },
  {
    slug: "ucretsiz-cekici",
    pageTitle: "Ücretsiz Çekici ve Lojistik Hizmeti",
    breadcrumbLabel: "Ücretsiz Çekici",
    metaDescription:
      "Türkiye genelinde kapınızdan ücretsiz çekici ile araç teslimi; sigortalı taşıma ve planlı lojistik.",
    bannerImage:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1920&q=80",
    bannerAlt: "Çekici ve lojistik",
    mainImage:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1400&q=80",
    mainImageAlt: "Profesyonel çekici hizmeti",
    headerDescription:
      "Randevulu planlama, sigortalı taşıma ve tek merkezden koordinasyon ile aracınızı güvenle alıyoruz.",
    paragraphs: [
      "Ücretsiz çekici hizmetimiz, hasarlı veya hareket edemeyen aracınızın adresinizden alınması ve operasyon merkezimize veya anlaşmalı noktaya taşınması için tasarlanmıştır. Taşıma öncesi araç durumu ve teslim bilgileri kayıt altına alınır; sigortalı taşıma seçenekleriyle risk minimize edilir.",
      "Lojistik ekibimiz rota ve zaman penceresini önceden bildirir; çekici ve sürücü bilgileri paylaşılır. Türkiye’nin farklı illerinde anlaşmalı filolarla çalışarak süreklilik sağlarız.",
      "Bu hizmet, çoğu satın alma ve ekspertiz paketimizde tanımlı koşullarla ücretsiz sunulur; özel mesafe veya özel ekipman ihtiyaçlarında tarafınıza önceden net bilgi verilir.",
    ],
    processSteps: [
      {
        title: "Randevu oluşturma",
        description:
          "Adres, iletişim ve araç bilgilerinizi alıyoruz; uygun çekici saati planlıyoruz.",
        Icon: CalendarClock,
      },
      {
        title: "Yerinde tespit ve yükleme",
        description:
          "Ekip aracı güvenli şekilde yükler; hasar fotoğrafları ve kilometre kaydı alınır.",
        Icon: MapPin,
      },
      {
        title: "Sigortalı taşıma",
        description:
          "Taşıma sürecinde geçerli sigorta kapsamı ile yol güvenliği sağlanır.",
        Icon: ShieldCheck,
      },
      {
        title: "Teslim ve teslim tutanağı",
        description:
          "Varış noktasında teslim imzası; operasyon ekibine bilgi aktarımı tamamlanır.",
        Icon: Truck,
      },
    ],
    faqs: [
      {
        id: "1",
        question: "Çekici gerçekten ücretsiz mi?",
        answer:
          "Belirlenen mesafe ve paket koşulları dahilinde ücretsizdir; özel rota veya vinç ihtiyacında önceden fiyatlandırma yapılır.",
      },
      {
        id: "2",
        question: "Aracım çalışmıyor; yine de alınır mı?",
        answer:
          "Evet. Çalışmayan, aküsü bitmiş veya lastik patlamış araçlar için uygun çekici tipi atanır.",
      },
      {
        id: "3",
        question: "Teslim süresi ne kadar?",
        answer:
          "Mesafe ve yoğunluğa göre aynı gün veya planlanan gün içinde teslim; net saat aralığı bildirilir.",
      },
      {
        id: "4",
        question: "Hangi illerde geçerli?",
        answer:
          "Türkiye genelinde operasyon ağımız vardır; uzak bölgeler için ek süre ve planlama sözlü olarak bildirilir.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DETAIL.find((s) => s.slug === slug);
}
