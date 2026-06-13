import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/db";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Bireysel terapi, çift terapisi, ergen terapisi, kaygı ve stres yönetimi, depresyon desteği, travma ve yas süreci, online terapi. Her hizmet için detaylı bilgi.",
};

export default function ServicesPage() {
  const services = getServices();
  return (
    <div>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-12">
        <span className="eyebrow">Hizmetler</span>
        <h1 className="mt-3 text-[40px] lg:text-[56px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28] max-w-3xl">
          Size uygun terapi biçimini birlikte keşfedelim
        </h1>
        <p className="mt-6 text-[16px] lg:text-[17px] text-[#4a4a45] leading-[1.7] max-w-2xl">
          Sunduğum hizmetler, danışanın ihtiyaçlarına ve çalışılan konuya göre
          şekillenen, kanıta dayalı yöntemlerle yürütülen bireysel psikoterapi
          süreçleridir. Her hizmet için ilk tanışma görüşmesinde birlikte bir
          çalışma planı oluşturuyoruz.
        </p>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12">
        <div className="space-y-6">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.slug}
              className="scroll-mt-32 border border-[#e8dfce] bg-white p-7 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4">
                <div className="text-[11px] font-mono text-[#7a7670] mb-3">
                  {String(s.order).padStart(2, "0")} / Hizmet
                </div>
                <h2 className="text-[26px] lg:text-[32px] font-semibold text-[#2a2a28] leading-[1.15]">
                  {s.title}
                </h2>
                <p className="mt-4 text-[14px] text-[#4a4a45] leading-relaxed">
                  {s.short}
                </p>
                <div className="mt-6 space-y-2 text-[12px] text-[#4a4a45]">
                  <div className="flex items-start gap-2">
                    <span className="text-[#7a7670] w-20 flex-shrink-0">Format</span>
                    <span>{s.format}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#7a7670] w-20 flex-shrink-0">Süre</span>
                    <span>{s.duration}</span>
                  </div>
                </div>
                <Link href="/randevu" className="mt-7 btn-sage !py-2.5 !text-[12px]">
                  Bu Hizmet İçin Randevu
                </Link>
              </div>
              <div className="lg:col-span-8 lg:border-l lg:border-[#e8dfce] lg:pl-10">
                <h3 className="text-[13px] uppercase tracking-[0.15em] text-[#6b7a5d] font-semibold mb-3">
                  Hakkında
                </h3>
                <p className="text-[15px] text-[#4a4a45] leading-[1.8]">
                  {s.description}
                </p>
                <h3 className="text-[13px] uppercase tracking-[0.15em] text-[#6b7a5d] font-semibold mt-7 mb-3">
                  Beklenen Faydalar
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14px] text-[#4a4a45]">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-[#6b7a5d] mt-0.5 flex-shrink-0">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#d4dcc9]/40 py-16 lg:py-20 mt-12">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10 text-center">
          <h2 className="text-[24px] lg:text-[32px] font-semibold text-[#2a2a28]">
            Hangi hizmetin size uygun olduğundan emin değil misiniz?
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a45] leading-relaxed">
            İlk tanışma görüşmesinde sizi dinler, ihtiyaçlarınızı anlar ve birlikte
            en uygun hizmeti belirleriz.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/randevu" className="btn-primary">Randevu Talebi Oluştur</Link>
            <Link href="/iletisim" className="btn-secondary">Bana Yazın</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
