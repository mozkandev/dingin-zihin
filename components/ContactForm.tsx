"use client";

import { useActionState, useEffect } from "react";
import { submitContact, type FormState } from "@/lib/actions";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState<FormState | null, FormData>(
    submitContact,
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
      <div id="form-success" className="border border-[#8a9a7b] bg-[#d4dcc9]/30 p-8" role="status" aria-live="polite">
        <div className="flex items-center gap-2 text-[#6b7a5d] mb-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12.5l2.5 2.5L16 9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="eyebrow !text-[#6b7a5d]">Mesajınız iletildi</span>
        </div>
        <h3 className="text-xl font-semibold text-[#2a2a28] mb-2">Teşekkür ederim</h3>
        <p className="text-[15px] text-[#4a4a45] leading-relaxed">
          Mesajınız bana ulaştı. En kısa sürede size dönüş yapacağım.
        </p>
      </div>
    );
  }

  let fe: Record<string, string> = {};
  if (state && state.ok === false) {
    fe = state.fieldErrors || {};
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="form-label">Ad Soyad *</label>
          <input id="c-name" name="name" type="text" required className="form-field" autoComplete="name" />
          {fe.name && <p className="text-xs text-red-700 mt-1">{fe.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="form-label">E-posta *</label>
          <input id="c-email" name="email" type="email" required className="form-field" autoComplete="email" />
          {fe.email && <p className="text-xs text-red-700 mt-1">{fe.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="form-label">Konu *</label>
        <input id="c-subject" name="subject" type="text" required className="form-field" />
        {fe.subject && <p className="text-xs text-red-700 mt-1">{fe.subject}</p>}
      </div>
      <div>
        <label htmlFor="c-message" className="form-label">Mesajınız *</label>
        <textarea id="c-message" name="message" rows={5} required className="form-field resize-y" />
        {fe.message && <p className="text-xs text-red-700 mt-1">{fe.message}</p>}
      </div>
      <div className="flex items-start gap-3">
        <input
          id="c-kvkk"
          name="kvkk_consent"
          type="checkbox"
          required
          className="mt-0.5 w-4 h-4 accent-[#6b7a5d] cursor-pointer"
        />
        <label htmlFor="c-kvkk" className="text-[12px] text-[#4a4a45] leading-relaxed cursor-pointer">
          <a href="/kvkk" className="underline underline-offset-2 text-[#2a2a28]">KVKK aydınlatma metnini</a> okudum, onaylıyorum. *
        </label>
      </div>
      {fe.kvkk_consent && <p className="text-xs text-red-700 -mt-2">{fe.kvkk_consent}</p>}

      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-50">
        {pending ? "Gönderiliyor…" : "Mesaj Gönder"}
      </button>
    </form>
  );
}
