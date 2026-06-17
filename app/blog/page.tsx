import type { Metadata } from "next";
import { getBlogPosts, getBlogCategories } from "@/lib/db";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Psikoloji, kaygı yönetimi, ilişkiler, öz şefkat, stres yönetimi ve terapi süreci üzerine yazılar.",
};

export default function BlogIndex() {
  const posts = getBlogPosts();
  const categories = getBlogCategories();

  return (
    <div>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-10">
        <span className="eyebrow">Blog</span>
        <h1 className="mt-3 text-[40px] lg:text-[56px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28] max-w-3xl">
          Psikoloji üzerine düşünceler
        </h1>
        <p className="mt-6 text-[16px] text-[#4a4a45] leading-[1.7] max-w-2xl">
          Bilimsel kaynaklara dayanan, günlük yaşama uygulanabilir yazılar.
          Tanı koymayan veya tedavi vaat etmeyen, bilgilendirme amaçlı
          içeriklerdir.
        </p>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 border-y border-[#e8dfce]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] uppercase tracking-[0.15em] text-[#7a7670] mr-2">Kategoriler</span>
          {categories.map((c) => (
            <span
              key={c}
              className="px-3 py-1.5 bg-white border border-[#e8dfce] text-[12px] text-[#4a4a45]"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
