import Link from "next/link";
import { getServices, getBlogPosts, getFaqs } from "@/lib/db";
import FaqAccordion from "@/components/FaqAccordion";

export default function HomePage() {
  const services = getServices();
  const posts = getBlogPosts().slice(0, 3);
  const faqs = getFaqs().slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-60">
          <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-[#d4dcc9] to-transparent blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-[#e8dfce] to-transparent blur-3xl" />
        </div>
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-24 lg:pt-32 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 fade-up fade-up-1">
              <span className="eyebrow">Klinik Psikolog · İstanbul</span>
              <h1 className="mt-4 text-[40px] lg:text-[56px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28]">
                İç dünyanızı<br />
                <span className="text-[#6b7a5d]">güvenli bir alanda</span><br />
                keşfetmek için
              </h1>
              <p className="mt-7 text-[16px] lg:text-[17px] leading-[1.7] text-[#4a4a45] max-w-xl">
                Yetişkin, çift ve ergen terapisi. Etik çerçevede, kanıta dayalı
                yöntemlerle, gizliliğiniz korunarak yürütülen bireysel bir
                psikoterapi süreci. Online ve yüz yüze seans seçenekleriyle.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/randevu" className="btn-sage">
                  Randevu Al
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
                <Link href="/hizmetler" className="btn-secondary">
                  Hizmetleri İncele
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
                <div>
                  <div className="text-2xl font-semibold text-[#2a2a28]">12+</div>
                  <div className="text-[12px] text-[#7a7670] mt-1">Yıl deneyim</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-[#2a2a28]">2000+</div>
                  <div className="text-[12px] text-[#7a7670] mt-1">Danışan</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-[#2a2a28]">7</div>
                  <div className="text-[12px] text-[#7a7670] mt-1">Hizmet alanı</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 fade-up fade-up-3">
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-[#d4dcc9] to-[#e8dfce] rounded-sm" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 200 200" className="w-full h-full p-12" aria-hidden>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6b7a5d" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#6b7a5d" stopOpacity="0.15" />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="78" fill="none" stroke="#6b7a5d" strokeWidth="0.5" opacity="0.4" />
                    <circle cx="100" cy="100" r="60" fill="none" stroke="#6b7a5d" strokeWidth="0.5" opacity="0.5" />
                    <circle cx="100" cy="100" r="42" fill="none" stroke="#6b7a5d" strokeWidth="0.5" opacity="0.6" />
                    <circle cx="100" cy="100" r="22" fill="url(#g1)" />
                    <circle cx="100" cy="100" r="3" fill="#6b7a5d" />
                    <path d="M 100 22 Q 130 70 100 100 Q 70 130 100 178" fill="none" stroke="#6b7a5d" strokeWidth="0.5" opacity="0.4" />
                  </svg>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white border border-[#e8dfce] p-5 max-w-[200px]">
                  <p className="text-[12px] text-[#4a4a45] leading-relaxed italic">
                    "Duygularınızı anlamak, kendinize dönebileceğiniz en kısa yol."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-y border-[#e8dfce] bg-[#f1ece2]/50">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { t: "Mutlak Gizlilik", d: "Meslek etiği ve KVKK kapsamında tüm görüşmeler gizlidir." },
              { t: "Lisanslı Uzman", d: "Klinik psikolog unvanı ve süpervizyon almış profesyonel destek." },
              { t: "Etik Çerçeve", d: "Bilimsel araştırmalarla desteklenen, kanıta dayalı yöntemler." },
            ].map((x) => (
              <div key={x.t} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#6b7a5d] flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#faf7f2" strokeWidth="1.6">
                    <path d="M5 12.5l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#2a2a28] mb-1">{x.t}</h3>
                  <p className="text-[13px] text-[#4a4a45] leading-relaxed">{x.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <span className="eyebrow">Hizmetler</span>
              <h2 className="mt-3 text-[32px] lg:text-[44px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28] max-w-xl">
                Size uygun terapi biçimini birlikte belirleyelim
              </h2>
            </div>
            <Link href="/hizmetler" className="link-underline text-[14px] text-[#2a2a28] self-start md:self-end">
              Tüm hizmetler →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.id}
                href={`/hizmetler#${s.slug}`}
                className="card-hover block bg-white border border-[#e8dfce] p-7 lg:p-8 group"
              >
                <span className="text-[11px] font-mono text-[#7a7670]">
                  {String(s.order).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[20px] font-semibold text-[#2a2a28] group-hover:text-[#6b7a5d] transition-colors">
                  {s.title}
                </h3>
                <p className="mt-3 text-[14px] text-[#4a4a45] leading-relaxed">
                  {s.short}
                </p>
                <div className="mt-6 flex items-center text-[12px] text-[#6b7a5d] font-medium">
                  Detay
                  <svg className="ml-1.5 group-hover:translate-x-1 transition-transform" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PSYCHOLOGIST INTRO */}
      <section className="py-20 lg:py-28 bg-[#2a2a28] text-[#faf7f2]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] max-w-sm mx-auto lg:mx-0 bg-gradient-to-br from-[#6b7a5d] to-[#3a4533] flex items-center justify-center relative">
                <svg viewBox="0 0 200 200" className="w-3/4 h-3/4 opacity-30" aria-hidden>
                  <circle cx="100" cy="80" r="32" fill="#faf7f2" />
                  <path d="M 40 180 Q 100 130 160 180" fill="#faf7f2" />
                </svg>
                <div className="absolute bottom-4 right-4 text-[10px] font-mono opacity-50">
                  © Dingin Zihin Psikoloji
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="eyebrow !text-[#a8b094]">Psikolog</span>
              <h2 className="mt-3 text-[32px] lg:text-[44px] leading-[1.1] tracking-tight font-semibold text-[#faf7f2]">
                Dr. Psk. Dan. Elif Kaya
              </h2>
              <p className="mt-2 text-[14px] text-[#a8b094]">
                Klinik Psikolog · Bilişsel Davranışçı Terapi · EMDR Uygulayıcısı
              </p>
              <div className="mt-7 space-y-4 text-[15px] leading-[1.75] text-[#d8d2c5] max-w-2xl">
                <p>
                  12 yılı aşkın süredir yetişkin, çift ve ergen danışanlarla
                  çalışıyorum. Çalışmalarımda bilişsel davranışçı terapi, şema
                  terapi ve EMDR yöntemlerini danışanın ihtiyaçlarına göre
                  bütünleştiriyorum.
                </p>
                <p>
                  Terapide önemli olan, danışanın kendi iç kaynaklarını keşfetmesi
                  ve sürdürülebilir değişim için güvenli bir ilişki
                  kurabilmesidir. Her danışanın hikâyesi kendine özgüdür; bu
                  özgünlüğe saygı, çalışma biçiminin temelini oluşturur.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/hakkimda" className="inline-flex items-center gap-2 text-[13px] text-[#faf7f2] link-underline">
                  Hakkımda daha fazla
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <span className="eyebrow">Terapi Süreci</span>
            <h2 className="mt-3 text-[32px] lg:text-[44px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28]">
              Birlikte ilerlediğimiz dört temel aşama
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: "01", t: "İlk Görüşme", d: "Tanışma, beklentilerin anlaşılması ve çalışma planının oluşturulması." },
              { n: "02", t: "Değerlendirme", d: "Yaşam öyküsü, güçlü yanlar ve çalışılacak konuların haritalandırılması." },
              { n: "03", t: "Terapi Çalışması", d: "Bireysel hedeflere yönelik, kanıta dayalı yöntemlerle düzenli seanslar." },
              { n: "04", t: "Sonlandırma", d: "Kazanımların gözden geçirilmesi ve sürdürülebilirliğin desteklenmesi." },
            ].map((step) => (
              <div key={step.n} className="border-t border-[#6b7a5d] pt-5">
                <div className="text-[12px] font-mono text-[#6b7a5d] mb-3">{step.n}</div>
                <h3 className="text-[18px] font-semibold text-[#2a2a28] mb-2">{step.t}</h3>
                <p className="text-[14px] text-[#4a4a45] leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="py-20 lg:py-28 bg-[#f1ece2]/50 border-y border-[#e8dfce]">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow">Sıkça Sorulan Sorular</span>
              <h2 className="mt-3 text-[28px] lg:text-[40px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28]">
                Aklınızdaki soruların yanıtları
              </h2>
            </div>
            <Link href="/sss" className="link-underline text-[14px] text-[#2a2a28]">Tüm sorular →</Link>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">Blog & Yazılar</span>
              <h2 className="mt-3 text-[32px] lg:text-[44px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28] max-w-xl">
                Psikoloji üzerine düşünceler
              </h2>
            </div>
            <Link href="/blog" className="link-underline text-[14px] text-[#2a2a28]">Tüm yazılar →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((p) => (
              <Link
                key={p.id}
                href={`/blog/${p.slug}`}
                className="card-hover group block bg-white border border-[#e8dfce] overflow-hidden"
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-[#d4dcc9] to-[#e8dfce] relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 100 60" className="w-1/2 opacity-25" aria-hidden>
                      <circle cx="50" cy="30" r="20" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
                      <circle cx="50" cy="30" r="12" fill="none" stroke="#6b7a5d" strokeWidth="0.5" />
                      <circle cx="50" cy="30" r="2" fill="#6b7a5d" />
                    </svg>
                  </div>
                  <div className="absolute top-4 left-4 bg-white/90 px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-[#4a4a45]">
                    {p.category}
                  </div>
                </div>
                <div className="p-6 lg:p-7">
                  <div className="text-[11px] text-[#7a7670] mb-2">
                    {new Date(p.published_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })} · {p.read_minutes} dk okuma
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#2a2a28] leading-snug group-hover:text-[#6b7a5d] transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[13px] text-[#4a4a45] leading-relaxed line-clamp-3">
                    {p.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-[#d4dcc9]/40">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10 text-center">
          <span className="eyebrow">İlk Adım</span>
          <h2 className="mt-3 text-[32px] lg:text-[48px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28]">
            İlk görüşme için bana ulaşın
          </h2>
          <p className="mt-5 text-[15px] lg:text-[16px] text-[#4a4a45] leading-relaxed max-w-2xl mx-auto">
            Bilgilendirme amaçlı ilk tanışma görüşmesi ücretsizdir. Sürecin nasıl
            ilerleyeceğini birlikte konuşabileceğimiz 20 dakikalık bir görüşme
            için formu doldurabilir ya da doğrudan telefonla ulaşabilirsiniz.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/randevu" className="btn-primary">Randevu Talebi Oluştur</Link>
            <Link href="/iletisim" className="btn-secondary">İletişime Geç</Link>
          </div>
          <p className="mt-8 text-[12px] text-[#7a7670] max-w-2xl mx-auto leading-relaxed">
            Bu web sitesi bilgilendirme amaçlıdır. Acil kriz durumlarında 112'yi
            arayın veya en yakın sağlık kuruluşuna başvurun.
          </p>
        </div>
      </section>
    </div>
  );
}
