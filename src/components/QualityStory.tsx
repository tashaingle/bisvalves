import Image from "next/image";
import { certifications } from "@/lib/resources";
import { PillButton } from "./PillButton";

// Full-width dark band: the BNV10FC section drawing glows behind a centred
// statement, and the approvals sit underneath as a ruled row.
export function QualityStory() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/images/bis/bnv10fc-section-lines.png"
          alt=""
          width={690}
          height={1083}
          sizes="900px"
          className="absolute top-1/2 left-1/2 h-[150%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(54,165,66,0.28),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(black,transparent_25%,transparent_70%,black)]" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 py-28 text-center md:px-10 md:py-40">
        <p className="text-[13px] font-medium tracking-[0.08em] text-brass uppercase">Quality</p>
        <h2 className="display-light mx-auto mt-5 max-w-[14ch] text-[clamp(2.6rem,6vw,5.6rem)]">
          Approved for the duty
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-[17px] leading-relaxed text-white/65">
          A quality system approved by Bureau Veritas, with approvals for
          explosive atmospheres, pressure equipment and functional safety
          across our key ranges.
        </p>
        <PillButton href="/quality" tone="white" className="mt-10">
          Quality and certification
        </PillButton>
      </div>

      <ul className="relative mx-auto grid max-w-[1320px] border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c) => (
          <li
            key={c.code}
            className="border-white/15 px-5 py-8 max-lg:border-b sm:odd:border-r md:px-8 lg:border-r lg:last:border-r-0"
          >
            <p className="text-[13px] text-brass tabular-nums">{c.code}</p>
            <h3 className="mt-5 text-xl font-medium">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/55">{c.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
