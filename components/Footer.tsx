import { Instagram, Phone, MapPin } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-brand-ink/10 bg-brand-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark size={40} />
            <div>
              <p className="font-serif text-lg font-semibold tracking-widest text-brand-ink">
                真善美眼鏡
              </p>
              <p className="font-display text-sm italic tracking-widest text-brand-ink/60">
                Since 1990
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-brand-ink/60">
            真誠、善意、美好 —— 陪伴桃園八德街坊超過 35 年。
          </p>
        </div>

        <div className="text-sm text-brand-ink/70">
          <p className="mb-3 font-serif text-xs uppercase tracking-[0.3em] text-brand-navy">
            Contact
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              桃園市八德區介壽路一段 895 號
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} />
              <a href="tel:+886-3-361-5195" className="hover:text-brand-navy">
                03-361-5195
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram size={16} />
              <a
                href="https://www.instagram.com/j.s.m_optical"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-navy"
              >
                @j.s.m_optical
              </a>
            </li>
          </ul>
        </div>

        <div className="text-sm text-brand-ink/70">
          <p className="mb-3 font-serif text-xs uppercase tracking-[0.3em] text-brand-navy">
            Hours
          </p>
          <ul className="space-y-1">
            <li>週一 – 週六　11:00 – 21:00</li>
            <li className="text-brand-ink/50">週日　公休</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-ink/10 py-5">
        <p className="text-center text-xs tracking-widest text-brand-ink/50">
          © {new Date().getFullYear()} 真善美眼鏡 JSM Optical. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
