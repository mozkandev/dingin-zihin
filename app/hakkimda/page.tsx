import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Hakkımda",
  description:
    "Dr. Psk. Dan. Elif Kaya — Klinik Psikolog. Eğitim, sertifikalar, terapi yaklaşımı ve etik ilkeler.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-12">
        <span className="eyebrow">Hakkımda</span>
        <h1 className="mt-3 text-[40px] lg:text-[56px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28] max-w-3xl">
          Psikolojinin insanın kendisiyle<br />dürüst bir karşılaşması olduğuna inanıyorum.
        </h1>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md relative overflow-hidden sticky top-28 bg-gradient-to-br from-[#d4dcc9] to-[#e8dfce]">
              <Image
                src="/images/about/psychologist-sticky.jpg"
                alt="Klinik Psikolog Elif Kaya, samimi portre"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-[24px] lg:text-[28px] font-semibold text-[#2a2a28] mb-4">Biyografi</h2>
              <div className="space-y-4 text-[15px] leading-[1.8] text-[#4a4a45]">
                <p>
                  1985 İstanbul doğumluyum. Lisans eğitimimi Boğaziçi Üniversitesi
                  Psikoloji Bölümü'nde, yüksek lisansımı ise Klinik Psikoloji
                  alanında tamamladım. Doktora çalışmamı travma sonrası stres
                  belirtileri ve EMDR'nin etkinliği üzerine yürüttüm.
                </p>
                <p>
                  12 yılı aşkın süredir özel muayenehanemde ve kurumsal
                  kliniklerde yetişkin, çift ve ergen danışanlarla çalışıyorum.
                  Danışanlarımın farklı yaşam öyküleri, beni sürekli öğrenmeye ve
                  yaklaşımımı güncellemeye motive ediyor.
                </p>
                <p>
                  Çalışmalarımda kanıta dayalı terapi yöntemlerini esas alıyor,
                  danışanın ihtiyaçlarına göre eklektik bir yaklaşımla
                  bütünleştiriyorum. Süpervizyon alarak mesleki gelişimimi
                  sürdürmeye devam ediyorum.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-[24px] lg:text-[28px] font-semibold text-[#2a2a28] mb-4">Eğitim</h2>
              <ul className="space-y-3 text-[14px] text-[#4a4a45]">
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div><strong className="text-[#2a2a28]">Doktora</strong> — Klinik Psikoloji, 2014</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div><strong className="text-[#2a2a28]">Yüksek Lisans</strong> — Klinik Psikoloji, 2010</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div><strong className="text-[#2a2a28]">Lisans</strong> — Psikoloji, Boğaziçi Üniversitesi, 2008</div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[24px] lg:text-[28px] font-semibold text-[#2a2a28] mb-4">Sertifikalar & Eğitimler</h2>
              <ul className="space-y-3 text-[14px] text-[#4a4a45]">
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div>Bilişsel Davranışçı Terapi Uygulayıcı Sertifikası (BDT)</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div>EMDR Europe Onaylı Terapist</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div>Şema Terapi Sertifika Programı</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div>Çift ve Aile Terapisi Eğitimi (420 saat)</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#6b7a5d] mt-1">·</span>
                  <div>Krize Müdahale ve Travma Sonrası Destek</div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[24px] lg:text-[28px] font-semibold text-[#2a2a28] mb-4">Terapi Yaklaşımım</h2>
              <div className="space-y-4 text-[15px] leading-[1.8] text-[#4a4a45]">
                <p>
                  Çalışmalarımda bilişsel davranışçı terapi (BDT), şema terapi
                  ve EMDR yöntemlerini danışanın ihtiyaçlarına göre
                  bütünleştiriyorum. Her danışanın öyküsü farklı olduğu için,
                  tek bir yöntemle sınırlı kalmadan esnek bir çerçeve
                  oluşturuyorum.
                </p>
                <p>
                  Terapide "iyileşme" sabit bir varış noktası değil, her danışan
                  için farklı biçimlerde deneyimlenen bir süreçtir. Önemli olan,
                  danışanın kendi iç kaynaklarını keşfetmesi ve sürdürülebilir
                  bir değişim yönünde güvenli adımlar atabilmesidir.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-[24px] lg:text-[28px] font-semibold text-[#2a2a28] mb-4">Etik İlkelerim</h2>
              <ul className="space-y-3 text-[14px] text-[#4a4a45]">
                {[
                  "Gizlilik ilkesine koşulsuz bağlılık",
                  "Meslek etiği kurallarına tam uyum",
                  "Kanıta dayalı yöntemlerle çalışma",
                  "Sürekli süpervizyon ve mesleki gelişim",
                  "Sınır netliği ve profesyonel mesafe",
                  "Kültürel duyarlılık ve danışana saygı",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4dcc9] text-[#6b7a5d] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12.5l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex gap-3">
              <Link href="/randevu" className="btn-sage">Randevu Al</Link>
              <Link href="/hizmetler" className="btn-secondary">Hizmetler</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
