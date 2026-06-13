"use client";

import { useActionState, useEffect } from "react";
import { submitAppointment, type FormState } from "@/lib/actions";
import { sessionTypeLabel } from "@/lib/validation";

export default function AppointmentForm() {
  const [state, formAction, pending] = useActionState<FormState | null, FormData>(
    submitAppointment,
    null
  );

  useEffect(() => {
    if (state?.ok) {
      const el = document.getElementById("form-success");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state]);

  if (state?.ok) {
    return (
      <div
        id="form-success"
        className="border border-[#8a9a7b] bg-[#d4dcc9]/30 p-8 lg:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[#6b7a5d] mb-3">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12.5l2.5 2.5L16 9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="eyebrow !text-[#6b7a5d]">Talebiniz alındı</span>
        </div>
        <h3 className="text-2xl font-semibold text-[#2a2a28] mb-3">
          Randevu talebiniz başarıyla iletildi
        </h3>
        <p className="text-[15px] text-[#4a4a45] leading-relaxed mb-4">
          Talebinizi kısa süre içinde değerlendireceğim.{" "}
          <strong className="text-[#2a2a28]">En geç 24 saat içinde</strong> e-posta
          veya telefon yoluyla sizinle iletişime geçeceğim. Acil durumlarda lütfen
          112'yi arayın.
        </p>
        <p className="text-xs text-[#7a7670]">
          Referans kodu: <span className="font-mono text-[#4a4a45]">{state.record.id}</span>
        </p>
      </div>
    );
  }

  let fe: Record<string, string> = {};
  if (state && state.ok === false) {
    fe = state.fieldErrors || {};
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="form-label">Ad *</label>
          <input id="name" name="name" type="text" required className="form-field" autoComplete="given-name" />
          {fe.name && <p className="text-xs text-red-700 mt-1">{fe.name}</p>}
        </div>
        <div>
          <label htmlFor="surname" className="form-label">Soyad *</label>
          <input id="surname" name="surname" type="text" required className="form-field" autoComplete="family-name" />
          {fe.surname && <p className="text-xs text-red-700 mt-1">{fe.surname}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="form-label">E-posta *</label>
          <input id="email" name="email" type="email" required className="form-field" autoComplete="email" />
          {fe.email && <p className="text-xs text-red-700 mt-1">{fe.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="form-label">Telefon *</label>
          <input id="phone" name="phone" type="tel" required className="form-field" placeholder="05XX XXX XX XX" autoComplete="tel" />
          {fe.phone && <p className="text-xs text-red-700 mt-1">{fe.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="preferred_date" className="form-label">Tercih edilen tarih *</label>
          <input id="preferred_date" name="preferred_date" type="date" required className="form-field" />
          {fe.preferred_date && <p className="text-xs text-red-700 mt-1">{fe.preferred_date}</p>}
        </div>
        <div>
          <label htmlFor="session_type" className="form-label">Oturum tipi *</label>
          <select id="session_type" name="session_type" required className="form-field" defaultValue="">
            <option value="" disabled>Seçiniz</option>
            {Object.entries(sessionTypeLabel).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          {fe.session_type && <p className="text-xs text-red-700 mt-1">{fe.session_type}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="form-label">Mesajınız *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="form-field resize-y"
          placeholder="Kısaca sizi ziyarete getiren konuyu, varsa önceki terapi deneyiminizi ve beklentilerinizi paylaşabilirsiniz."
        />
        {fe.message && <p className="text-xs text-red-700 mt-1">{fe.message}</p>}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="kvkk_consent"
          name="kvkk_consent"
          type="checkbox"
          required
          className="mt-0.5 w-4 h-4 accent-[#6b7a5d] cursor-pointer"
        />
        <label htmlFor="kvkk_consent" className="text-[12px] text-[#4a4a45] leading-relaxed cursor-pointer">
          <a href="/kvkk" className="underline underline-offset-2 text-[#2a2a28]">KVKK aydınlatma metnini</a> okudum,
          kişisel verilerimin bu çerçevede işlenmesini kabul ediyorum. *
        </label>
      </div>
      {fe.kvkk_consent && <p className="text-xs text-red-700 -mt-3">{fe.kvkk_consent}</p>}

      {!state?.ok && fe && Object.keys(fe).length > 0 && (
        <p className="text-sm text-red-700">Lütfen formdaki hataları düzeltiniz.</p>
      )}

      <div className="pt-2">
        <button type="submit" disabled={pending} className="btn-sage disabled:opacity-50 disabled:cursor-not-allowed">
          {pending ? "Gönderiliyor…" : "Randevu Talebi Gönder"}
        </button>
      </div>

      <p className="text-[11px] text-[#7a7670] leading-relaxed pt-2">
        Bu form bilgilendirme amaçlıdır. Acil kriz durumlarında 112'yi arayın
        veya en yakın sağlık kuruluşuna başvurun.
      </p>
    </form>
  );
}
