import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Dingin Zihin Psikoloji iletişim bilgileri, adres, çalışma saatleri ve iletişim formu. KVKK uyumlu.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-10">
        <span className="eyebrow">İletişim</span>
        <h1 className="mt-3 text-[40px] lg:text-[56px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28] max-w-3xl">
          Bana ulaşın
        </h1>
        <p className="mt-6 text-[16px] text-[#4a4a45] leading-[1.7] max-w-2xl">
          Sorularınız, randevu talepleriniz veya bilgi almak için aşağıdaki
          kanallardan birini kullanabilirsiniz. En kısa sürede size dönüş
          yapacağım.
        </p>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="eyebrow mb-3">Adres</h2>
              <p className="text-[15px] text-[#2a2a28] leading-relaxed">
                Caferağa Mahallesi<br />
                Moda Caddesi No: 12/4<br />
                Kadıköy / İstanbul
              </p>
            </div>
            <div>
              <h2 className="eyebrow mb-3">Telefon & E-posta</h2>
              <p className="text-[15px] text-[#2a2a28] leading-relaxed">
                <a href="tel:+902161234567" className="link-underline">0216 123 45 67</a><br />
                <a href="mailto:iletisim@dinginzihin.com" className="link-underline">iletisim@dinginzihin.com</a>
              </p>
            </div>
            <div>
              <h2 className="eyebrow mb-3">Çalışma Saatleri</h2>
              <ul className="text-[14px] text-[#2a2a28] space-y-1.5">
                <li className="flex justify-between max-w-xs"><span>Pazartesi – Cuma</span><span className="text-[#4a4a45]">10:00 – 19:00</span></li>
                <li className="flex justify-between max-w-xs"><span>Cumartesi</span><span className="text-[#4a4a45]">11:00 – 16:00</span></li>
                <li className="flex justify-between max-w-xs"><span>Pazar</span><span className="text-[#4a4a45]">Kapalı</span></li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow mb-3">Sosyal Medya</h2>
              <div className="flex gap-3">
                <a href="#" aria-label="Instagram" className="w-10 h-10 border border-[#d8d2c5] flex items-center justify-center text-[#4a4a45] hover:bg-[#2a2a28] hover:text-[#faf7f2] hover:border-[#2a2a28] transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
                </a>
                <a href="#" aria-label="LinkedIn" className="w-10 h-10 border border-[#d8d2c5] flex items-center justify-center text-[#4a4a45] hover:bg-[#2a2a28] hover:text-[#faf7f2] hover:border-[#2a2a28] transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v8M8 7v.01M12 18v-5a2 2 0 0 1 4 0v5"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h2 className="eyebrow mb-3">Konum</h2>
              <div className="aspect-[16/10] bg-[#d4dcc9] border border-[#e8dfce] flex items-center justify-center text-[#6b7a5d] text-[13px]">
                <div className="text-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="mx-auto mb-2 opacity-60">
                    <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  Kadıköy / İstanbul
                </div>
              </div>
              <p className="text-[11px] text-[#7a7670] mt-2">
                Harita yüklenemedi. Adres için yukarıya bakınız.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#e8dfce] p-7 lg:p-10">
              <h2 className="text-[22px] font-semibold text-[#2a2a28] mb-1">Mesaj Gönderin</h2>
              <p className="text-[13px] text-[#7a7670] mb-7">
                Formu doldurun, en kısa sürede size dönüş yapayım.
              </p>
              <ContactForm />
            </div>

            <div className="mt-6 bg-[#f1ece2] border border-[#e8dfce] p-5">
              <p className="text-[12px] text-[#4a4a45] leading-relaxed">
                <strong className="text-[#2a2a28]">⚠ Acil durumlarda:</strong>{" "}
                Bu iletişim formu bilgilendirme amaçlıdır. Acil kriz
                durumlarında <a href="tel:112" className="font-semibold underline">112</a>'yi
                arayın veya en yakın sağlık kuruluşuna başvurun.{" "}
                <Link href="/sss" className="underline">SSS sayfasını</Link> da inceleyebilirsiniz.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
