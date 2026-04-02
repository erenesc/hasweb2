import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";

const LAST_UPDATED = "02.04.2026";

const TOC = [
  { id: "bolum-1", label: "1. Veri sorumlusu" },
  { id: "bolum-2", label: "2. İşlenen kişisel veriler" },
  { id: "bolum-3", label: "3. İşleme amaçları" },
  { id: "bolum-4", label: "4. Aktarım" },
  { id: "bolum-5", label: "5. Toplama yöntemi ve hukuki sebep" },
  { id: "bolum-6", label: "6. İlgili kişinin hakları" },
  { id: "bolum-7", label: "7. Başvuru" },
] as const;

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | Digital Atelier",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.",
};

export default function KvkkPage() {
  return (
    <LegalDocumentShell
      title="KVKK Aydınlatma Metni"
      lastUpdated={LAST_UPDATED}
      toc={[...TOC]}
    >
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, veri
        sorumlusu sıfatıyla kişisel verileriniz hakkında sizi bilgilendiriyoruz.
      </p>

      <h2 id="bolum-1">1. Veri sorumlusu</h2>
      <p>
        Kişisel verileriniz, [ünvan / adres bilgisi işletmenize göre
        güncellenecektir] sıfatıyla Digital Atelier tarafından işlenmektedir.
      </p>

      <h2 id="bolum-2">2. İşlenen kişisel veriler</h2>
      <p>Örneğin şu kategorilerde veriler işlenebilir:</p>
      <ul>
        <li>Kimlik (ad, soyad), iletişim (telefon, e-posta), lokasyon (şehir).</li>
        <li>
          Müşteri işlem bilgisi: araç markası, modeli, model yılı, kilometresi,
          hasar durumu, teklif sürecine ilişkin kayıtlar.
        </li>
        <li>İşlem güvenliği ve teknik log verileri (ör. IP, oturum bilgisi).</li>
      </ul>

      <h2 id="bolum-3">3. İşleme amaçları</h2>
      <p>Kişisel verileriniz özellikle şu amaçlarla işlenir:</p>
      <ul>
        <li>Hasarlı araç alım süreçlerinin yürütülmesi ve teklif oluşturulması.</li>
        <li>Sözleşme süreçleri, faturalama ve yasal yükümlülüklerin yerine getirilmesi.</li>
        <li>İletişim faaliyetlerinin yürütülmesi ve taleplerinize yanıt verilmesi.</li>
        <li>Hizmet kalitesinin artırılması ve güvenliğin sağlanması.</li>
      </ul>

      <h2 id="bolum-4">4. Aktarım</h2>
      <p>
        Verileriniz; kanunen zorunlu olduğu ölçüde veya hizmetin ifası için
        gerekli olduğu sürece iş ortaklarımıza, hukuk ve danışmanlık
        firmalarına, yetkili kamu kurum ve kuruluşlarına KVKK’ya uygun olarak
        aktarılabilir.
      </p>

      <h2 id="bolum-5">5. Toplama yöntemi ve hukuki sebep</h2>
      <p>
        Veriler; web sitesi formları, çağrı merkezi, e-posta ve benzeri
        kanallarla otomatik veya otomatik olmayan yollarla toplanır. İşleme;
        Kanun’un 5 ve 6. maddelerinde öngörülen şartlara (sözleşmenin kurulması
        veya ifası, hukuki yükümlülük, meşru menfaat, açık rıza vb.) dayanır.
      </p>

      <h2 id="bolum-6">6. İlgili kişinin hakları</h2>
      <p>KVKK’nın 11. maddesi uyarınca;</p>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>Kanun’da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme, silme, yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>Münhasıran otomatik sistemler ile analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
      </ul>
      <p>haklarına sahipsiniz.</p>

      <h2 id="bolum-7">7. Başvuru</h2>
      <p>
        Haklarınızı kullanmak için başvurularınızı yazılı olarak veya Kişisel
        Verileri Koruma Kurulu’nun belirleyeceği diğer yöntemlerle iletebilirsiniz.
        İletişim: <Link href="/iletisim">İletişim sayfamız</Link> veya kayıtlı elektronik
        posta / güvenli kanallar üzerinden.
      </p>
    </LegalDocumentShell>
  );
}
