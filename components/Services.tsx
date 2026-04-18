import { Eye, Glasses, Sparkles, Wrench } from "lucide-react";

const services = [
  {
    icon: Eye,
    title: "專業驗光",
    desc: "由合格驗光師親自操作，結合電腦驗光與綜合驗光儀，為您找到最精準的度數。",
  },
  {
    icon: Glasses,
    title: "鏡框選配",
    desc: "依臉型、膚色與使用情境，為您推薦最合適的鏡框款式，戴得舒適也戴得自信。",
  },
  {
    icon: Sparkles,
    title: "鏡片配製",
    desc: "提供日系、德系等優質鏡片品牌，從抗藍光、變色、多焦點到運動專用，一應俱全。",
  },
  {
    icon: Wrench,
    title: "售後保養",
    desc: "免費鏡架調整、螺絲鎖緊、鼻墊更換，終身保養服務，讓眼鏡陪您走得更久。",
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-brand-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="font-display text-sm uppercase tracking-[0.4em] text-brand-navy">
            Services
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-wider text-brand-ink md:text-4xl">
            服務項目
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-brand-accent" />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-brand-ink/10 bg-white/50 p-7 backdrop-blur transition hover:border-brand-navy/40 hover:bg-white"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy transition group-hover:bg-brand-navy group-hover:text-brand-cream">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold tracking-wider text-brand-ink">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed tracking-wide text-brand-ink/70">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
