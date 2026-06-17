import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/db";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Yazı bulunamadı" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage(
  { params }: { params: Promise<Params> }
) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const all = getBlogPosts();
  const other = all.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article>
      <header className="max-w-[820px] mx-auto px-6 lg:px-10 pt-16 pb-10">
        <Link href="/blog" className="text-[12px] text-[#6b7a5d] link-underline">← Tüm yazılar</Link>
        <div className="mt-6 flex items-center gap-3 text-[12px] text-[#7a7670]">
          <span className="px-2.5 py-1 bg-[#d4dcc9] text-[#6b7a5d] font-medium tracking-wider uppercase">
            {post.category}
          </span>
          <span>
            {new Date(post.published_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span>· {post.read_minutes} dk okuma</span>
        </div>
        <h1 className="mt-5 text-[34px] lg:text-[46px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28]">
          {post.title}
        </h1>
        <p className="mt-5 text-[17px] text-[#4a4a45] leading-[1.7]">
          {post.excerpt}
        </p>
        <div className="mt-7 flex items-center gap-3 text-[13px] text-[#4a4a45]">
          <div className="w-9 h-9 rounded-full bg-[#6b7a5d] text-[#faf7f2] flex items-center justify-center text-[11px] font-medium">
            EK
          </div>
          <div>
            <div className="font-medium text-[#2a2a28]">{post.author}</div>
            <div className="text-[11px] text-[#7a7670]">Klinik Psikolog</div>
          </div>
        </div>
      </header>

      <div className="max-w-[820px] mx-auto px-6 lg:px-10 pb-20">
        <div className="aspect-[16/9] relative overflow-hidden mb-10 bg-gradient-to-br from-[#d4dcc9] to-[#e8dfce]">
          {post.cover_image ? (
            <Image
              src={post.cover_image}
              alt={post.cover_alt ?? post.title}
              fill
              priority
              sizes="(max-width: 820px) 100vw, 820px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 100 60" className="w-1/3 opacity-30" aria-hidden>
                <circle cx="50" cy="30" r="22" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
                <circle cx="50" cy="30" r="14" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
                <circle cx="50" cy="30" r="2" fill="#6b7a5d" />
              </svg>
            </div>
          )}
        </div>

        <div className="prose-content space-y-5 text-[16px] leading-[1.85] text-[#2a2a28]">
          {post.body.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#e8dfce]">
          <p className="text-[12px] text-[#7a7670] leading-relaxed">
            <strong className="text-[#4a4a45]">Önemli not:</strong> Bu yazı
            bilgilendirme amaçlıdır. Tanı koymaz, tedavi vaat etmez. Kişisel
            durumunuza uygun değerlendirme için bir uzmandan destek almanız
            önerilir. Acil durumlarda 112'yi arayın.
          </p>
        </div>
      </div>

      {other.length > 0 && (
        <section className="bg-[#f1ece2]/50 border-t border-[#e8dfce] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <h2 className="text-[20px] font-semibold text-[#2a2a28] mb-8">Diğer yazılar</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {other.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="card-hover block bg-white border border-[#e8dfce] p-6"
                >
                  <div className="text-[11px] uppercase tracking-wider text-[#6b7a5d] mb-2">
                    {p.category}
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#2a2a28]">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
