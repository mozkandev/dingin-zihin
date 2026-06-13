import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-[640px] mx-auto px-6 lg:px-10 py-32 text-center">
      <span className="eyebrow">404 · Sayfa bulunamadı</span>
      <h1 className="mt-4 text-[40px] lg:text-[56px] leading-[1.05] font-semibold text-[#2a2a28]">
        Aradığınız sayfa burada değil
      </h1>
      <p className="mt-6 text-[15px] text-[#4a4a45] leading-relaxed">
        Tıkladığınız bağlantı geçersiz olabilir veya sayfa kaldırılmış
        olabilir. Aşağıdaki bağlantılarla devam edebilirsiniz.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Anasayfa</Link>
        <Link href="/iletisim" className="btn-secondary">İletişim</Link>
      </div>
    </div>
  );
}
