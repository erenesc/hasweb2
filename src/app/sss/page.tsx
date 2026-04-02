import type { Metadata } from "next";
import { SssFaqContent } from "@/components/sss/SssFaqContent";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular | Digital Atelier",
  description:
    "Satış süreci, ödeme ve noter, çekici ve lojistik hakkında sıkça sorulan sorular ve yanıtlar.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80";

export default function SssPage() {
  return (
    <>
      <PageHeader
        title="Sıkça Sorulan Sorular"
        description="Satıştan ödemeye, çekiciden evraka kadar merak ettiklerinizi kategoriler halinde topladık; yine de özel bir durumunuz varsa bizimle iletişime geçebilirsiniz."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "S.S.S." },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          alt: "Kurumsal ofis ortamı",
          priority: true,
        }}
      />
      <SssFaqContent />
    </>
  );
}
