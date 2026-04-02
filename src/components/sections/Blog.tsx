import { BlogCard } from "@/components/ui/BlogCard";
import { BLOG_POSTS } from "@/data/blogPosts";

const posts = BLOG_POSTS.slice(0, 3);

export function Blog() {
  return (
    <section className="bg-white py-20 text-on-surface">
      <div className="container">
        <div className="mb-12 text-center md:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#225295] md:text-sm">
            GÜNCEL İÇERİKLER
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Hasarlı Araç Dünyasından Haberler
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8 lg:gap-10">
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              href={`/blog/${post.slug}`}
              imageUrl={post.imageUrl}
              imageAlt={post.title}
              category={post.category}
              title={post.title}
              excerpt={post.excerpt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
