import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";

export const metadata: Metadata = {
  title: "Randevu Al",
  description:
    "İlk tanışma görüşmesi için randevu talebi oluşturun. Bilgilendirme amaçlı ilk görüşme ücretsizdir. KVKK uyumlu form.",
};

export default function AppointmentPage() {
  return (
    <div>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Randevu</span>
            <h1 className="mt-3 text-[36px] lg:text-[48px] leading-[1.1] tracking-tight font-semibold text-[#2a2a28]">
              İlk tanışma görüşmesi için bana ulaşın
            </h1>
            <p className="mt-6 text-[15px] text-[#4a4a45] leading-[1.75]">
              Aşağıdaki formu doldurduğunuzda, talebiniz bana iletilecektir.
              En geç <strong className="text-[#2a2a28]">24 saat içinde</strong>
              {" "}e-posta veya telefon yoluyla sizinle iletişime geçeceğim.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { t: "İlk görüşme ücretsiz", d: "Bilgilendirme amaçlı 20 dakikalık tanışma görüşmesi." },
                { t: "Esnek zamanlama", d: "Hafta içi ve cumartesi günleri farklı saat seçenekleri." },
                { t: "Online veya yüz yüze", d: "Size uygun formatta seans seçimi." },
                { t: "Gizlilik garantili", d: "KVKK uyumlu, güvenli veri saklama." },
              ].map((x) => (
                <div key={x.t} className="flex items-start gap-3 border-l-2 border-[#6b7a5d] pl-4">
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#2a2a28] mb-0.5">{x.t}</h3>
                    <p className="text-[13px] text-[#4a4a45] leading-relaxed">{x.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-[#f1ece2] border border-[#e8dfce] p-5">
              <p className="text-[12px] text-[#4a4a45] leading-relaxed">
                <strong className="text-[#2a2a28]">Acil durumlarda:</strong> Bu form bilgilendirme
                amaçlıdır. Acil kriz durumlarında <a href="tel:112" className="font-semibold underline">112</a>'yi
                arayın veya en yakın sağlık kuruluşuna başvurun.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#e8dfce] p-7 lg:p-10">
              <h2 className="text-[20px] font-semibold text-[#2a2a28] mb-1">Randevu Talep Formu</h2>
              <p className="text-[13px] text-[#7a7670] mb-7">
                Tüm alanlar zorunludur. Bilgileriniz gizli tutulur.
              </p>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
