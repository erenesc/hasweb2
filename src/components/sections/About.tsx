/**
 * Tanıtım videosu — kendi kanalınızdaki video ID’si ile değiştirin.
 * Örnek: youtube.com/watch?v=ABC123 → "ABC123"
 */
const YOUTUBE_VIDEO_ID = "M7lc1UVf-VE";

export function About() {
  return (
    <section className="bg-white py-20 text-on-surface">
      <div className="container">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#225295] md:text-sm">
              BİZ KİMİZ?
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl md:leading-snug">
              10 yıllık tecrübemizle, her hasarlı araca bir &quot;değerli
              varlık&quot; olarak yaklaşıyoruz.
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-on-surface-variant md:text-lg">
              <p>
                Sektördeki karmaşık süreci, şeffaf ve güvenilir bir ticaret
                zeminine taşıyoruz. Digital Atelier, modern otomotiv ekspertiz
                tekniklerini yüksek finansal güçle birleştirerek aracınızın
                gerçek değerini size anında ulaştırır.
              </p>
              <p>
                Bizim için her otomobil, durumu ne olursa olsun, bir sanattır.
              </p>
            </div>
          </div>

          <div className="relative w-full">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-2xl">
              {/* Kapak — iframe altında; yüklenirken arka planda görünür */}
              <img
                src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`}
                alt=""
                className="absolute inset-0 z-0 h-full w-full object-cover"
              />
              <iframe
                title="Digital Atelier tanıtım videosu"
                className="absolute inset-0 z-10 h-full w-full border-0"
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
