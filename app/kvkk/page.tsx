import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Dingin Zihin Psikoloji KVKK aydınlatma metni.",
};

export default function KvkkPage() {
  return (
    <div className="max-w-[820px] mx-auto px-6 lg:px-10 py-20">
      <span className="eyebrow">Yasal</span>
      <h1 className="mt-3 text-[40px] lg:text-[48px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28]">
        KVKK Aydınlatma Metni
      </h1>
      <p className="mt-3 text-[13px] text-[#7a7670]">
        6698 sayılı Kişisel Verilerin Korunması Kanunu · Madde 10
      </p>

      <div className="mt-10 space-y-7 text-[15px] leading-[1.8] text-[#4a4a45]">
        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">Veri Sorumlusu</h2>
          <p>
            <strong className="text-[#2a2a28]">Dingin Zihin Psikoloji</strong> ·
            Dr. Psk. Dan. Elif Kaya<br />
            Caferağa Mah. Moda Cad. No: 12/4 Kadıköy / İstanbul<br />
            E-posta: <a href="mailto:iletisim@dinginzihin.com" className="underline text-[#2a2a28]">iletisim@dinginzihin.com</a><br />
            Telefon: <a href="tel:+902161234567" className="underline text-[#2a2a28]">0216 123 45 67</a>
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">Toplanan Kişisel Veriler</h2>
          <p>Web sitemiz üzerinden sunulan randevu ve iletişim formları aracılığıyla aşağıdaki kişisel veriler toplanmaktadır:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5">
            <li><strong className="text-[#2a2a28]">Kimlik bilgileri:</strong> ad, soyad</li>
            <li><strong className="text-[#2a2a28]">İletişim bilgileri:</strong> e-posta, telefon numarası</li>
            <li><strong className="text-[#2a2a28]">Talep bilgileri:</strong> tercih edilen tarih, oturum tipi, mesaj içeriği</li>
            <li><strong className="text-[#2a2a28]">Onay kayıtları:</strong> KVKK aydınlatma metni onayı</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">Kişisel Verilerin İşlenme Amaçları</h2>
          <p>Toplanan kişisel veriler aşağıdaki amaçlarla işlenmektedir:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5">
            <li>Randevu taleplerinin alınması, değerlendirilmesi ve yanıtlanması</li>
            <li>İletişim formları aracılığıyla iletilen mesajlara dönüş yapılması</li>
            <li>Hizmet sunumuna ilişkin süreçlerin yönetilmesi</li>
            <li>Yasal yükümlülüklerin yerine getirilmesi</li>
            <li>Mesleki etik kuralları çerçevesinde kayıtların tutulması</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">Veri Toplama Yöntemi ve Hukuki Sebep</h2>
          <p>
            Verileriniz, web sitemizdeki formlar aracılığıyla sizin aktif
            katılımınızla toplanmaktadır. Hukuki sebep olarak{" "}
            <em>“ilgili kişinin açık rızası”</em> (KVKK m.5/1) ve{" "}
            <em>“sözleşmenin kurulması veya ifası”</em> (KVKK m.5/2-c)
            dayanakları uygulanmaktadır.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">Kişisel Verilerin Aktarımı</h2>
          <p>
            Toplanan kişisel veriler, yasal zorunluluk hâlleri dışında
            üçüncü kişilerle paylaşılmaz. Yurt dışına veri aktarımı
            yapılmamaktadır.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">Veri Saklama Süresi</h2>
          <p>
            Toplanan kişisel veriler, işlenme amacının gerektirdiği süre
            boyunca ve ilgili mevzuatın öngördüğü saklama süreleriyle sınırlı
            olarak saklanır. Süresi dolan veriler silinir, yok edilir veya
            anonim hâle getirilir.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">KVKK Madde 11 Uyarınca Haklarınız</h2>
          <p>İlgili kişi olarak aşağıdaki haklara sahipsiniz:</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1.5">
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme</li>
            <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
            <li>Yurt içinde/dışında aktarıldığı 3. kişileri öğrenme</li>
            <li>Eksik/yanlış işlenen verilerin düzeltilmesini isteme</li>
            <li>Şartlar oluştuğunda silinmesini/yok edilmesini isteme</li>
            <li>Otomatik sistemlerle aleyhine sonuç doğan analizlere itiraz etme</li>
            <li>Kanuna aykırı işleme nedeniyle zararın giderilmesini talep etme</li>
          </ol>
          <p className="mt-3">
            Bu haklarınızı kullanmak için yazılı olarak{" "}
            <a href="mailto:iletisim@dinginzihin.com" className="underline text-[#2a2a28]">iletisim@dinginzihin.com</a>{" "}
            adresine başvurabilirsiniz. Başvurular en kısa sürede ve en geç 30
            gün içinde sonuçlandırılır.
          </p>
        </section>

        <div className="mt-10 bg-[#f1ece2] border border-[#e8dfce] p-5">
          <p className="text-[13px] text-[#4a4a45] leading-relaxed">
            <strong className="text-[#2a2a28]">Onay:</strong> Web sitemizdeki
            formları doldurarak bu aydınlatma metnini okuduğunuzu ve kişisel
            verilerinizin yukarıda belirtilen çerçevede işlenmesini kabul
            ettiğinizi beyan etmiş olursunuz.
          </p>
        </div>
      </div>
    </div>
  );
}
