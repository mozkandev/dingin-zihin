import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2a2a28] text-[#f1ece2] mt-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <span
                className="w-8 h-8 rounded-full bg-[#6b7a5d] flex items-center justify-center text-[#faf7f2] text-sm font-medium"
                aria-hidden
              >
                DZ
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-[#faf7f2]">
                Dingin Zihin Psikoloji
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#d8d2c5] max-w-sm">
              Etik, gizli ve kanıta dayalı psikolojik destek. Yetişkin, çift ve
              ergen terapisi. Online ve yüz yüze seanslar.
            </p>
            <p className="text-xs text-[#a8a39a] mt-6 max-w-sm leading-relaxed">
              Bu web sitesi bilgilendirme amaçlıdır. Acil kriz durumlarında
              <span className="text-[#f1ece2] font-medium"> 112</span>'yi arayın veya
              en yakın sağlık kuruluşuna başvurun.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#a8a39a] mb-4">
              Sayfalar
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/hakkimda" className="text-[#d8d2c5] hover:text-[#faf7f2]">Hakkımda</Link></li>
              <li><Link href="/hizmetler" className="text-[#d8d2c5] hover:text-[#faf7f2]">Hizmetler</Link></li>
              <li><Link href="/blog" className="text-[#d8d2c5] hover:text-[#faf7f2]">Blog</Link></li>
              <li><Link href="/sss" className="text-[#d8d2c5] hover:text-[#faf7f2]">SSS</Link></li>
              <li><Link href="/randevu" className="text-[#d8d2c5] hover:text-[#faf7f2]">Randevu</Link></li>
              <li><Link href="/iletisim" className="text-[#d8d2c5] hover:text-[#faf7f2]">İletişim</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#a8a39a] mb-4">
              Yasal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/gizlilik" className="text-[#d8d2c5] hover:text-[#faf7f2]">Gizlilik Politikası</Link></li>
              <li><Link href="/kvkk" className="text-[#d8d2c5] hover:text-[#faf7f2]">KVKK Aydınlatma</Link></li>
              <li><Link href="/iletisim" className="text-[#d8d2c5] hover:text-[#faf7f2]">Çerez Politikası</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#a8a39a] mb-4">
              İletişim
            </h3>
            <ul className="space-y-2.5 text-sm text-[#d8d2c5]">
              <li>Caferağa Mah. Moda Cad. No: 12/4</li>
              <li>Kadıköy / İstanbul</li>
              <li className="pt-2"><a href="mailto:iletisim@dinginzihin.com" className="hover:text-[#faf7f2]">iletisim@dinginzihin.com</a></li>
              <li><a href="tel:+902161234567" className="hover:text-[#faf7f2]">0216 123 45 67</a></li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Instagram" className="w-9 h-9 border border-[#4a4a45] flex items-center justify-center text-[#d8d2c5] hover:bg-[#4a4a45] hover:text-[#faf7f2] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 border border-[#4a4a45] flex items-center justify-center text-[#d8d2c5] hover:bg-[#4a4a45] hover:text-[#faf7f2] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v8M8 7v.01M12 18v-5a2 2 0 0 1 4 0v5"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#4a4a45] mt-12 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-xs text-[#a8a39a]">
            © {year} Dingin Zihin Psikoloji. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-[#7a7670]">
            Klinik Psikolog · Uygulamalı Psikoloji Lisansı · Etik Kurul Onaylı
          </p>
        </div>
      </div>
    </footer>
  );
}
