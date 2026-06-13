import Link from "next/link";

export default function EmergencyBanner() {
  return (
    <div className="bg-[#f1ece2] border-b border-[#e8dfce]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-2.5 flex items-center gap-3 text-[12px] text-[#4a4a45]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#6b7a5d]" aria-hidden />
        <p>
          Acil kriz durumlarında{" "}
          <a href="tel:112" className="font-semibold text-[#2a2a28] underline underline-offset-2">
            112
          </a>
          {" "}veya en yakın sağlık kuruluşu. Bilgilendirme amaçlıdır.
        </p>
        <Link href="/iletisim" className="ml-auto link-underline text-[#4a4a45] hidden sm:inline">
          İletişim
        </Link>
      </div>
    </div>
  );
}
