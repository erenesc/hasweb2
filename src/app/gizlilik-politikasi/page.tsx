import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";

const LAST_UPDATED = "02.04.2026";

const TOC = [
  { id: "bolum-1", label: "1. Giriş ve kapsam" },
  { id: "bolum-2", label: "2. Toplanan veriler" },
  { id: "bolum-3", label: "3. İşleme amaçları ve hukuki sebepler" },
  { id: "bolum-4", label: "4. Saklama süreleri" },
  { id: "bolum-5", label: "5. Haklarınız" },
  { id: "bolum-6", label: "6. İletişim" },
] as const;

export const metadata: Metadata = {
  title: "Gizlilik Politikası | Digital Atelier",
  description:
    "Digital Atelier gizlilik politikası: kişisel verilerin korunması ve kullanımına ilişkin bilgilendirme.",
};

export default function GizlilikPolitikasiPage() {
  return (
    <LegalDocumentShell
      title="Gizlilik Politikası"
      lastUpdated={LAST_UPDATED}
      toc={[...TOC]}
    >
      <p>
        Bu metin, Digital Atelier (“Şirket”) tarafından işletilen web sitesi ve
        dijital kanallar üzerinden işlenen kişisel verilere ilişkin genel
        ilkeleri açıklar. Detaylı KVKK aydınlatma metnine{" "}
        <Link href="/kvkk">buradan</Link> ulaşabilirsiniz.
      </p>

      <h2 id="bolum-1">1. Giriş ve kapsam</h2>
      <p>
        Gizlilik politikamız; teklif formları, iletişim talepleri, çerezler ve
        benzeri yollarla elde edilen verilerin nasıl kullanıldığını özetler.
        Hizmetlerimizi kullanarak bu politikada belirtilen uygulamaları kabul
        etmiş sayılırsınız.
      </p>

      <h2 id="bolum-2">2. Toplanan veriler</h2>
      <p>Örneğin aşağıdaki türde veriler işlenebilir:</p>
      <ul>
        <li>
          <strong>Kimlik ve iletişim:</strong> ad, soyad, telefon, e-posta.
        </li>
        <li>
          <strong>Araç / işlem:</strong> marka, model, yıl, kilometre, hasar
          bilgisi, şehir.
        </li>
        <li>
          <strong>Teknik:</strong> IP adresi, tarayıcı türü, cihaz bilgisi,
          oturum çerezleri (çerez politikamıza bakınız).
        </li>
      </ul>

      <h2 id="bolum-3">3. İşleme amaçları ve hukuki sebepler</h2>
      <p>
        Veriler; teklif değerlendirmesi, sizinle iletişim, sözleşmenin
        kurulması veya ifası, meşru menfaat (güvenlik ve hizmet geliştirme) ve
        açık rıza (ticari ileti vb.) kapsamında işlenir. İşleme faaliyetleri
        6698 sayılı KVKK ve ilgili mevzuata uygun yürütülür.
      </p>

      <h2 id="bolum-4">4. Saklama süreleri</h2>
      <p>
        Kişisel veriler, işlendikleri amaç için gerekli süre boyunca ve yasal
        zamanaşımı / arşivleme yükümlülükleri çerçevesinde saklanır; süre sonunda
        silinir, yok edilir veya anonim hale getirilir.
      </p>

      <h2 id="bolum-5">5. Haklarınız</h2>
      <p>
        KVKK’nın 11. maddesi kapsamında; verilerinizin işlenip işlenmediğini
        öğrenme, düzeltme, silme, itiraz ve şikâyet hakkına sahipsiniz. Talepler
        için iletişim kanallarımızı kullanabilirsiniz.
      </p>

      <h2 id="bolum-6">6. İletişim</h2>
      <p>
        Gizlilik ile ilgili sorularınız için{" "}
        <Link href="/iletisim">İletişim</Link> sayfamızdan bize ulaşabilirsiniz.
      </p>
    </LegalDocumentShell>
  );
}
