"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

type Status = "idle" | "submitting" | "success" | "error";

const topics = ["驗光預約", "鏡框詢問", "鏡片詢問", "售後保養", "其他"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // honeypot
    if (data.get("company")) return;

    if (!FORMSPREE_ID) {
      setStatus("error");
      setErrorMsg("表單尚未設定，請直接來電 03-361-5195。");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setStatus("error");
        setErrorMsg(json?.error || "送出失敗，請稍後再試。");
      }
    } catch {
      setStatus("error");
      setErrorMsg("網路連線異常，請稍後再試。");
    }
  }

  return (
    <section id="contact-form" className="relative overflow-hidden bg-brand-cream py-24 md:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full ink-circle opacity-40" />

      <div className="relative mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-display text-sm uppercase tracking-[0.4em] text-brand-navy">
            Get in Touch
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-wider text-brand-ink md:text-4xl">
            留下您的聯絡方式
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-brand-accent" />
          <p className="mx-auto mt-6 max-w-xl text-base leading-loose tracking-wide text-brand-ink/70">
            填寫下列資訊，我們將在營業時間內儘快與您聯絡，為您安排驗光時段或回覆您的詢問。
          </p>
        </div>

        {status === "success" ? (
          <div className="mt-12 rounded-2xl border border-brand-moss/40 bg-white p-10 text-center shadow-sm">
            <CheckCircle2 className="mx-auto text-brand-moss" size={48} />
            <h3 className="mt-4 font-serif text-2xl font-semibold tracking-wider text-brand-ink">
              感謝您的來訊
            </h3>
            <p className="mt-3 text-brand-ink/70">
              我們已收到您的訊息，將於營業時間內儘速與您聯絡。
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 text-sm tracking-widest text-brand-navy underline-offset-4 hover:underline"
            >
              再次留言
            </button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-12 space-y-5 rounded-2xl border border-brand-ink/10 bg-white/70 p-8 backdrop-blur md:p-10"
          >
            {/* honeypot */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="姓名" name="name" required placeholder="王小明" />
              <Field
                label="聯絡電話"
                name="phone"
                type="tel"
                required
                placeholder="09XX-XXX-XXX"
              />
            </div>

            <Field label="Email（選填）" name="email" type="email" placeholder="you@example.com" />

            <div>
              <label className="mb-1.5 block text-sm tracking-widest text-brand-ink/80">
                想諮詢的項目
              </label>
              <select
                name="topic"
                defaultValue="驗光預約"
                className="w-full rounded-lg border border-brand-ink/20 bg-white px-4 py-3 text-brand-ink outline-none transition focus:border-brand-navy"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm tracking-widest text-brand-ink/80">
                留言（選填）
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="例：想預約週六下午的驗光、想了解變色鏡片價格……"
                className="w-full resize-none rounded-lg border border-brand-ink/20 bg-white px-4 py-3 text-brand-ink outline-none transition focus:border-brand-navy"
              />
            </div>

            {status === "error" && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-8 py-3.5 text-sm font-medium tracking-[0.25em] text-brand-cream transition hover:bg-brand-navyDark disabled:opacity-60"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> 送出中…
                </>
              ) : (
                <>
                  <Send size={16} /> 送出訊息
                </>
              )}
            </button>

            <p className="pt-1 text-center text-xs tracking-wider text-brand-ink/50">
              我們重視您的隱私，資料僅用於回覆您的詢問。
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm tracking-widest text-brand-ink/80">
        {label}
        {required && <span className="ml-1 text-brand-accent">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-brand-ink/20 bg-white px-4 py-3 text-brand-ink outline-none transition focus:border-brand-navy"
      />
    </div>
  );
}
