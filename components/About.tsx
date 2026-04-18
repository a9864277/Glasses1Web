import { Award, GraduationCap, BadgeCheck, Briefcase } from "lucide-react";

const credentials = [
  { icon: BadgeCheck, text: "國家驗光人員考試 合格驗光師" },
  { icon: Award, text: "中華民國眼鏡鏡片製作 丙級技術士" },
  { icon: GraduationCap, text: "元培醫事科技大學 視光學系" },
  { icon: Briefcase, text: "前小林眼鏡南崁忠孝店 店主任" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:gap-20">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.4em] text-brand-navy">
            About
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-wider text-brand-ink md:text-4xl">
            三十五載 · 真誠初心
          </h2>
          <div className="mt-6 h-px w-16 bg-brand-accent" />

          <div className="mt-8 space-y-5 text-base leading-loose tracking-wide text-brand-ink/80 md:text-lg">
            <p>
              自 1990 年於桃園八德落地深根，真善美眼鏡秉持「真誠、善意、美好」的理念，陪伴地方街坊一路走過三十五個年頭。
            </p>
            <p>
              我們相信每一副眼鏡，都是生活的夥伴——它映照著你看見的世界，也承載著你看向他人的溫度。因此我們不只販售鏡框，更用專業與耐心，為每位顧客量身找到最合適、最安心的那一副。
            </p>
            <p>
              從精準驗光、鏡片挑選、到鏡框調整與售後保養，每個環節我們都親力親為，因為我們相信——配一副好眼鏡，值得被認真對待。
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-brand-ink/10 bg-white/60 p-8 shadow-sm backdrop-blur md:p-10">
            <p className="font-display text-sm uppercase tracking-[0.4em] text-brand-navy">
              Chief Optometrist
            </p>
            <h3 className="mt-2 font-serif text-2xl font-bold tracking-widest text-brand-ink md:text-3xl">
              秦悅誠 <span className="text-base font-normal text-brand-ink/60">驗光師</span>
            </h3>
            <div className="mt-4 h-px w-12 bg-brand-accent" />

            <ul className="mt-6 space-y-4">
              {credentials.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-brand-ink/80">
                  <Icon size={20} className="mt-1 shrink-0 text-brand-navy" />
                  <span className="text-sm leading-relaxed tracking-wide md:text-base">{text}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 rounded-lg bg-brand-sand/60 p-4 text-sm leading-relaxed tracking-wide text-brand-ink/70">
              「每個人的眼睛，都值得一次最仔細的測量。」
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
