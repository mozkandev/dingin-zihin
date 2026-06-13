import { getAppointments, getContacts, isAdminRequest } from "@/lib/db";
import { sessionTypeLabel } from "@/lib/validation";

export const dynamic = "force-dynamic";

type SearchParams = { token?: string };

export default async function AdminPage(
  { searchParams }: { searchParams: Promise<SearchParams> }
) {
  const { token } = await searchParams;
  const authed = isAdminRequest(token);

  if (!authed) {
    return (
      <div className="max-w-[520px] mx-auto px-6 lg:px-10 py-24 text-center">
        <span className="eyebrow">Erişim Reddedildi</span>
        <h1 className="mt-3 text-[32px] font-semibold text-[#2a2a28]">
          Bu sayfa için yetkilendirme gerekiyor
        </h1>
        <p className="mt-3 text-[14px] text-[#4a4a45]">
          Yönetici token'ı URL'ye eklenmelidir.
        </p>
      </div>
    );
  }

  const appointments = getAppointments();
  const contacts = getContacts();

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
      <div className="mb-10">
        <span className="eyebrow">Yönetim Paneli</span>
        <h1 className="mt-2 text-[36px] font-semibold text-[#2a2a28]">Gelen Talepler</h1>
        <p className="mt-2 text-[14px] text-[#7a7670]">
          Bu panel demo amaçlıdır. Talepler in-memory olarak saklanmaktadır.
        </p>
      </div>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[20px] font-semibold text-[#2a2a28]">Randevu Talepleri</h2>
          <span className="text-[12px] px-2.5 py-1 bg-[#d4dcc9] text-[#6b7a5d] font-medium">
            {appointments.length} adet
          </span>
        </div>

        {appointments.length === 0 ? (
          <div className="border border-dashed border-[#d8d2c5] p-12 text-center">
            <p className="text-[14px] text-[#7a7670]">Henüz randevu talebi bulunmuyor.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {appointments.map((a) => (
              <article key={a.id} className="border border-[#e8dfce] bg-white p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#2a2a28]">
                      {a.name} {a.surname}
                    </h3>
                    <div className="text-[12px] text-[#7a7670] mt-0.5">
                      {new Date(a.created_at).toLocaleString("tr-TR")}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#7a7670]">{a.id}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-[#4a4a45] mb-3">
                  <div><span className="text-[#7a7670]">E-posta:</span> <a href={`mailto:${a.email}`} className="underline">{a.email}</a></div>
                  <div><span className="text-[#7a7670]">Telefon:</span> <a href={`tel:${a.phone}`} className="underline">{a.phone}</a></div>
                  <div><span className="text-[#7a7670]">Tarih:</span> {a.preferred_date}</div>
                  <div><span className="text-[#7a7670]">Oturum tipi:</span> {sessionTypeLabel[a.session_type]}</div>
                </div>
                <p className="text-[13px] text-[#2a2a28] bg-[#faf7f2] border border-[#e8dfce] p-3 leading-relaxed">
                  {a.message}
                </p>
                <div className="mt-3 flex items-center justify-between text-[12px]">
                  <span className="text-[#7a7670]">KVKK onayı: {a.kvkk_consent ? "✓ var" : "—"}</span>
                  <span className="px-2 py-0.5 bg-[#f1ece2] text-[#6b7a5d] uppercase tracking-wider text-[10px]">{a.status}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[20px] font-semibold text-[#2a2a28]">İletişim Mesajları</h2>
          <span className="text-[12px] px-2.5 py-1 bg-[#d4dcc9] text-[#6b7a5d] font-medium">
            {contacts.length} adet
          </span>
        </div>

        {contacts.length === 0 ? (
          <div className="border border-dashed border-[#d8d2c5] p-12 text-center">
            <p className="text-[14px] text-[#7a7670]">Henüz iletişim mesajı bulunmuyor.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {contacts.map((c) => (
              <article key={c.id} className="border border-[#e8dfce] bg-white p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#2a2a28]">{c.name}</h3>
                    <div className="text-[12px] text-[#7a7670] mt-0.5">
                      {new Date(c.created_at).toLocaleString("tr-TR")} · {c.subject}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#7a7670]">{c.id}</span>
                </div>
                <div className="text-[13px] text-[#4a4a45] mb-3">
                  <a href={`mailto:${c.email}`} className="underline">{c.email}</a>
                </div>
                <p className="text-[13px] text-[#2a2a28] bg-[#faf7f2] border border-[#e8dfce] p-3 leading-relaxed">
                  {c.message}
                </p>
                <div className="mt-3 flex items-center justify-between text-[12px]">
                  <span className="text-[#7a7670]">KVKK onayı: {c.kvkk_consent ? "✓ var" : "—"}</span>
                  <span className="px-2 py-0.5 bg-[#f1ece2] text-[#6b7a5d] uppercase tracking-wider text-[10px]">{c.status}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
