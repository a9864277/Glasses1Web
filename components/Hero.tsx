import { BrandMark } from "./BrandMark";

export function Hero() {
  return (
    <section
      id="top"
      // 1. 加上背景圖片的 Tailwind class 或 inline style，並設定滿版置中
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/store-bg.jpg')" }} // 請確保這裡的路徑與你的檔案位置一致
    >
      {/* 2. 新增一層半透明白色遮罩，讓文字保持清晰。你可以調整 bg-white/80 的數值 (例如 /70, /90) 來控制透明度 */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]"></div>

      {/* 原本的裝飾圓圈 (如果覺得背景太雜亂，這兩行也可以考慮註解掉) */}
      {/*<div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full ink-circle opacity-60 z-0" />*/}
      {/*<div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full ink-circle opacity-50 z-0" />*/}

      {/* 3. 確保主要內容的 z-index 比背景和遮罩高 (原本就有 relative 即可) */}
      <div className="relative mx-auto max-w-4xl px-6 text-center z-10">
        <div className="mb-8 flex justify-center animate-fade-in">
          <BrandMark size={120} />
        </div>

        <h1 className="animate-fade-up font-serif text-5xl font-bold tracking-[0.25em] text-brand-ink md:text-7xl">
          真善美眼鏡
        </h1>

        <p
          className="mt-4 font-display text-2xl italic tracking-[0.3em] text-brand-navy animate-fade-up md:text-3xl"
          style={{ animationDelay: "0.1s" }}
        >
          Since 1990
        </p>

        <div
          className="mx-auto mt-8 h-px w-24 bg-brand-ink/30 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        />

        <p
          className="mt-8 text-balance font-serif text-lg leading-loose tracking-wider text-brand-ink/80 animate-fade-up md:text-xl"
          style={{ animationDelay: "0.35s" }}
        >
          35 年專業驗光 · 用心為您挑選每一副眼鏡
          <br className="hidden md:block" />
          <span className="mt-2 block text-base text-brand-ink/60 md:mt-3 md:text-lg">
            真誠對待每一位顧客，善待每一雙明眸，成就生活中每一道美好風景
          </span>
        </p>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href="#contact-form"
            className="rounded-full bg-brand-navy px-8 py-3 text-sm font-medium tracking-[0.2em] text-brand-cream shadow-lg shadow-brand-navy/20 transition hover:-translate-y-0.5 hover:bg-brand-navyDark"
          >
            預約驗光
          </a>
          <a
            href="#contact"
            className="rounded-full border border-brand-ink/30 px-8 py-3 text-sm font-medium tracking-[0.2em] text-brand-ink transition hover:border-brand-ink hover:bg-brand-ink hover:text-brand-cream bg-white/50 backdrop-blur-sm"
          >
            聯絡我們
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.4em] text-brand-ink/70 animate-fade-in z-10"
        style={{ animationDelay: "0.8s" }}
      >
        SCROLL ↓
      </a>
    </section>
  );
}