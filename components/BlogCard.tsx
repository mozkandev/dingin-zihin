import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/db";

type Props = {
  post: BlogPost;
  size?: "default" | "compact";
};

// Card with optional cover image. Falls back to the original sage gradient +
// concentric-circle SVG placeholder so posts without cover_image still look
// intentional and consistent with the rest of the site.
export default function BlogCard({ post, size = "default" }: Props) {
  const aspectClass = size === "compact" ? "aspect-[16/9]" : "aspect-[16/10]";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-hover group block bg-white border border-[#e8dfce] overflow-hidden"
    >
      <div className={`${aspectClass} relative bg-gradient-to-br from-[#d4dcc9] to-[#e8dfce]`}>
        {post.cover_image ? (
          <Image
            src={post.cover_image}
            alt={post.cover_alt ?? post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 100 60" className="w-1/2 opacity-25" aria-hidden>
              <circle cx="50" cy="30" r="22" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
              <circle cx="50" cy="30" r="14" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
              <circle cx="50" cy="30" r="2" fill="#6b7a5d" />
            </svg>
          </div>
        )}
        <div className="absolute top-4 left-4 bg-white/95 px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#4a4a45] z-10">
          {post.category}
        </div>
      </div>
      <div className="p-6 lg:p-7">
        <div className="text-[11px] text-[#7a7670] mb-2">
          {new Date(post.published_at).toLocaleDateString("tr-TR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          · {post.read_minutes} dk okuma
        </div>
        <h3 className="text-[19px] font-semibold text-[#2a2a28] leading-snug group-hover:text-[#6b7a5d] transition-colors">
          {post.title}
        </h3>
        <p className="mt-3 text-[13px] text-[#4a4a45] leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
}
