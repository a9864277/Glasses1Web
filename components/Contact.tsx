import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const info = [
  {
    icon: MapPin,
    label: "門市地址",
    content: "桃園市八德區介壽路一段 895 號",
    href: "https://www.google.com/maps/search/?api=1&query=桃園市八德區介壽路一段895號+真善美眼鏡",
  },
  {
    icon: Phone,
    label: "預約電話",
    content: "03-361-5195",
    href: "tel:+886-3-361-5195",
  },
  {
    icon: Clock,
    label: "營業時間",
    content: "週一至週六 11:00 – 21:00",
    sub: "週日公休",
  },
  {
    icon: Instagram,
    label: "Instagram",
    content: "@j.s.m_optical",
    href: "https://www.instagram.com/j.s.m_optical",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-brand-navy text-brand-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:py-32">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.4em] text-brand-accent">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-wider md:text-4xl">
            歡迎蒞臨門市
          </h2>
          <div className="mt-6 h-px w-16 bg-brand-accent" />
          <p className="mt-6 text-base leading-loose tracking-wide text-brand-cream/80">
            無論您是想配一副新眼鏡、更換鏡片，或只是想來調整一下老花鏡腳——都歡迎走進店裡坐坐。
          </p>

          <ul className="mt-10 space-y-6">
            {info.map(({ icon: Icon, label, content, sub, href }) => (
              <li key={label} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-cream/20 bg-brand-cream/10">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs tracking-[0.3em] text-brand-cream/60">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="mt-1 block font-serif text-lg tracking-wide text-brand-cream transition hover:text-brand-accent"
                    >
                      {content}
                    </a>
                  ) : (
                    <p className="mt-1 font-serif text-lg tracking-wide">{content}</p>
                  )}
                  {sub && <p className="mt-0.5 text-sm text-brand-cream/60">{sub}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-xl shadow-black/20">
          <iframe
            title="真善美眼鏡 Google 地圖"
            src="https://www.google.com/maps?q=桃園市八德區介壽路一段895號&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "420px" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
