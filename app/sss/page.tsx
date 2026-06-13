import type { Metadata } from "next";
import { getFaqs } from "@/lib/db";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description:
    "İlk terapi görüşmesi, online terapi, gizlilik, terapi süresi, randevu iptali ve daha fazlası hakkında sık sorulan sorular.",
};

export default function FaqPage() {
  const faqs = getFaqs();
  return (
    <div>
      <section className="max-w-[1100px] mx-auto px-6 lg:px-10 pt-20 pb-10">
        <span className="eyebrow">SSS</span>
        <h1 className="mt-3 text-[40px] lg:text-[56px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28] max-w-3xl">
          Sıkça sorulan sorular
        </h1>
        <p className="mt-6 text-[16px] text-[#4a4a45] leading-[1.7] max-w-2xl">
          Terapi sürecine başlamadan önce merak edilen konular hakkında sıkça
          sorulan soruların yanıtlarını burada bulabilirsiniz. Aklınıza takılan
          başka bir konu varsa iletişim formundan bana yazabilirsiniz.
        </p>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 lg:px-10 py-10">
        <FaqAccordion faqs={faqs} />
      </section>

      <section className="bg-[#d4dcc9]/40 py-16 mt-12">
        <div className="max-w-[700px] mx-auto px-6 lg:px-10 text-center">
          <h2 className="text-[22px] lg:text-[26px] font-semibold text-[#2a2a28]">
            Sorunuzun yanıtını bulamadınız mı?
          </h2>
          <p className="mt-3 text-[14px] text-[#4a4a45] leading-relaxed">
            Bana doğrudan ulaşabilirsiniz.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="mailto:iletisim@dinginzihin.com" className="btn-primary">E-posta Gönder</a>
            <a href="tel:+902161234567" className="btn-secondary">0216 123 45 67</a>
          </div>
        </div>
      </section>
    </div>
  );
}
