import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Dingin Zihin Psikoloji gizlilik politikası.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-[820px] mx-auto px-6 lg:px-10 py-20">
      <span className="eyebrow">Yasal</span>
      <h1 className="mt-3 text-[40px] lg:text-[48px] leading-[1.05] tracking-tight font-semibold text-[#2a2a28]">
        Gizlilik Politikası
      </h1>
      <p className="mt-3 text-[13px] text-[#7a7670]">
        Son güncelleme: {new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
      </p>

      <div className="mt-10 space-y-7 text-[15px] leading-[1.8] text-[#4a4a45]">
        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">1. Genel Bilgilendirme</h2>
          <p>
            Dingin Zihin Psikoloji olarak danışanlarımızın ve web sitesi
            ziyaretçilerimizin gizliliğini korumayı taahhüt ediyoruz. Bu gizlilik
            politikası, kişisel verilerinizin hangi amaçlarla, nasıl ve hangi
            hukuki dayanakla işlendiğini açıklar. Politikamız 6698 sayılı Kişisel
            Verilerin Korunması Kanunu (KVKK) ile uyumludur.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">2. Toplanan Kişisel Veriler</h2>
          <p>Web sitemiz ve hizmet süreçlerimiz kapsamında aşağıdaki kişisel veriler toplanabilir:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5">
            <li>Kimlik bilgileri (ad, soyad)</li>
            <li>İletişim bilgileri (e-posta, telefon numarası)</li>
            <li>Tercih edilen randevu tarihi ve oturum tipi</li>
            <li>İletişim formundaki mesaj içeriği</li>
            <li>KVKK aydınlatma metni onay kaydı</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">3. Kişisel Verilerin İşlenme Amaçları</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Randevu taleplerinin alınması ve yanıtlanması</li>
            <li>İletişim formlarından gelen mesajlara dönüş yapılması</li>
            <li>Yasal yükümlülüklerin yerine getirilmesi</li>
            <li>Hizmet kalitesinin artırılması</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">4. Verilerin Paylaşımı</h2>
          <p>
            Toplanan kişisel veriler, yasal zorunluluk hâlleri dışında üçüncü
            kişilerle paylaşılmaz. Meslek etiği gereği terapötik süreçte
            paylaşılan bilgiler kesinlikle gizlidir. Yasal zorunluluk, ancak
            danışanın veya bir başkasının hayati tehlikesi söz konusu olduğunda
            doğabilir.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">5. Veri Saklama Süresi</h2>
          <p>
            Toplanan kişisel veriler, ilgili mevzuatın öngördüğü süreyle veya
            işlenme amacının gerektirdiği süreyle sınırlı olarak saklanır.
            Saklama süresi dolan veriler silinir, yok edilir veya anonim hale
            getirilir.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">6. KVKK Kapsamındaki Haklarınız</h2>
          <p>KVKK'nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5">
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme</li>
            <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
            <li>Yurt içinde/dışında aktarıldığı 3. kişileri öğrenme</li>
            <li>Eksik/yanlış işlenen verilerin düzeltilmesini isteme</li>
            <li>Şartlar oluştuğunda silinmesini/yok edilmesini isteme</li>
            <li>Otomatik sistemlerle aleyhine sonuç doğan analizlere itiraz etme</li>
          </ul>
          <p className="mt-3">
            Bu haklarınızı kullanmak için <a href="mailto:iletisim@dinginzihin.com" className="underline text-[#2a2a28]">iletisim@dinginzihin.com</a>{" "}
            adresine yazılı talep iletebilirsiniz.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">7. Çerezler (Cookies)</h2>
          <p>
            Web sitemizde yalnızca zorunlu teknik çerezler kullanılmaktadır.
            Pazarlama veya analitik amaçlı çerez kullanılmamaktadır. Zorunlu
            çerezler, web sitesinin temel işlevselliği için gereklidir.
          </p>
        </section>

        <section>
          <h2 className="text-[18px] font-semibold text-[#2a2a28] mb-2">8. Değişiklikler</h2>
          <p>
            Bu gizlilik politikası, mevzuat değişiklikleri veya hizmet
            süreçlerindeki güncellemeler doğrultusunda revize edilebilir.
            Güncellemeler bu sayfada yayımlanır.
          </p>
        </section>
      </div>
    </div>
  );
}
