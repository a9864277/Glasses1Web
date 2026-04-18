import Image from "next/image";

const products = [
  {
    img: "/products/transitions.jpg",
    tag: "新品登場",
    title: "Transitions GEN S 全視線鏡片",
    desc: "第九代全視線科技，室外遇紫外線秒變色，室內褪色更靈敏。8 色隨心選擇：RUBY、SAPPHIRE、GREY、AMBER、EMERALD、BROWN、AMETHYST、GRAPHITE GREEN。",
  },
  {
    img: "/products/sunglasses.jpg",
    tag: "時尚太陽眼鏡",
    title: "odbo 經典圓框",
    desc: "金屬圓框結合極致輕盈設計，雙樑造型復古有型。搭配 Transitions 變色鏡片，一副眼鏡一天的光影都剛剛好。",
  },
  {
    img: "/products/rosegold.jpg",
    tag: "光學鏡框",
    title: "春日玫瑰金・氣質橢圓",
    desc: "玫瑰金色金屬細框，搭配粉色漸層鏡腳，是春日最溫柔的存在。輕盈舒適，適合日常與辦公情境。",
  },
];

export function Products() {
  return (
    <section 
      id="products" 
      // 1. 設置背景圖片，並確保滿版置中
      className="relative overflow-hidden py-24 md:py-32 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/store-h.png')" }} // 請確保檔名與路徑正確
    >
      {/* 2. 核心修改：加入一個較強的半透明白色遮罩，並配合毛玻璃效果 */}
      {/* 這層遮罩將淡化背景的複雜細節，同時突顯文字與卡片 */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>

      {/* 3. 確保主要內容容器 z-index 比遮罩高，並保持原本佈局 */}
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="font-display text-sm uppercase tracking-[0.4em] text-brand-navy">
            Products
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-wider text-brand-ink md:text-4xl">
            嚴選商品 · 質感之作
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-brand-accent" />
          {/* 4. 字體顏色調整：提高對比度 */}
          {/* 將描述性文字提高到更深的墨水色 (原本為 /70) */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-loose tracking-wide text-brand-ink">
            我們精選國內外優質品牌鏡框與頂級鏡片品牌，從日常配戴到專業機能，都為您準備最適合的選擇。
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.title}
              // 卡片本身是 bg-white 的，它們不需要被遮罩，因此會浮在背景之上，保持清晰
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-sand">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-brand-navy/90 px-3 py-1 text-xs tracking-widest text-brand-cream shadow-sm">
                  {p.tag}
                </span>
              </div>
              <div className="p-6 md:p-7">
                <h3 className="font-serif text-lg font-semibold tracking-wider text-brand-ink md:text-xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed tracking-wide text-brand-ink/70">
                  {p.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* 5. 字體顏色調整：提高底部文字的對比度 */}
        <p className="mt-12 text-center text-sm tracking-widest text-brand-ink font-medium">
          更多商品歡迎至門市選購・或追蹤 IG{" "}
          <a
            href="https://www.instagram.com/j.s.m_optical"
            target="_blank"
            rel="noreferrer"
            className="text-brand-navy underline-offset-4 hover:underline"
          >
            @j.s.m_optical
          </a>
        </p>
      </div>
    </section>
  );
}