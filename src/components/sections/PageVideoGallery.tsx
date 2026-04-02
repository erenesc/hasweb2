export type PageVideoItem = {
  id: string;
  title: string;
};

export type PageVideoGalleryProps = {
  heading: string;
  description?: string;
  videos: PageVideoItem[];
};

export function PageVideoGallery({
  heading,
  description,
  videos,
}: PageVideoGalleryProps) {
  return (
    <section
      className="border-t border-slate-100 bg-slate-50 py-16 md:py-20"
      aria-labelledby="page-video-gallery-heading"
    >
      <div className="container">
        <div className="mb-10 max-w-3xl">
          <h2
            id="page-video-gallery-heading"
            className="text-2xl font-bold tracking-tight text-on-surface md:text-3xl lg:text-4xl"
          >
            {heading}
          </h2>
          {description ? (
            <p className="mt-3 text-base leading-relaxed text-on-surface-variant md:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <figure key={video.id} className="flex flex-col gap-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200/80">
                <iframe
                  title={video.title}
                  className="absolute inset-0 h-full w-full border-0"
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <figcaption className="text-sm font-medium text-on-surface md:text-base">
                {video.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
