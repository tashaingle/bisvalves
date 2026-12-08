import { site } from "@/lib/site";
import { PillButton } from "./PillButton";

export function FinalCTA() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 className="display-light max-w-[20ch] text-[clamp(1.9rem,3.4vw,3rem)]">
            Need a valve that isn&apos;t in the catalogue?
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/60">
            Tell us the fluid, pressure and space. Our engineers will tell you
            what we can make.
          </p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <PillButton href="/contact">Contact us</PillButton>
          <div className="mt-6 text-[15px] text-white/65">
            <a href={site.phoneHref} className="block tabular-nums hover:text-white">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-white">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
