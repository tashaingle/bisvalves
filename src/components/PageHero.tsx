// Inner-page opener: the same rounded charcoal panel as the homepage hero, so
// the dark header sits inside it on every page.
export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="bg-white p-2 md:p-3">
      <div className="rounded-[16px] bg-[#222] text-white">
        <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-14 md:px-10 md:pt-40 md:pb-20">
          <p className="label">{kicker}</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,4.2vw,3.6rem)] leading-[0.98] font-extrabold tracking-[0.01em] text-balance uppercase [font-variation-settings:'wdth'_104]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{lede}</p>
          )}
        </div>
      </div>
    </section>
  );
}
