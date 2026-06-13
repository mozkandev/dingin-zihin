import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts, getBlogCategories } from "@/lib/db";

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
            <Link
              key={p.id}
              href={`/blog/${p.slug}`}
              className="card-hover group block bg-white border border-[#e8dfce] overflow-hidden"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-[#d4dcc9] to-[#e8dfce] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 100 60" className="w-1/2 opacity-30" aria-hidden>
                    <circle cx="50" cy="30" r="22" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
                    <circle cx="50" cy="30" r="14" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
                    <circle cx="50" cy="30" r="2" fill="#6b7a5d" />
                  </svg>
                </div>
                <div className="absolute top-4 left-4 bg-white/95 px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#4a4a45]">
                  {p.category}
                </div>
              </div>
              <div className="p-6 lg:p-7">
                <div className="text-[11px] text-[#7a7670] mb-2">
                  {new Date(p.published_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })} · {p.read_minutes} dk
                </div>
                <h3 className="text-[19px] font-semibold text-[#2a2a28] leading-snug group-hover:text-[#6b7a5d] transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-[13px] text-[#4a4a45] leading-relaxed line-clamp-3">
                  {p.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
