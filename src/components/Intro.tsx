import Link from "next/link";
import { industries, type Industry } from "@/lib/industries";
import { ValveSpin } from "./ValveSpin";

// Where the valves go to work. A big light statement, then the markets in two
// full-width columns of icon, name and typical uses, with a manifold turning
// in the dark between them.
const picks = ["subsea", "topside", "downhole", "industrial-gas", "high-pressure-systems"];

const icons: Record<string, React.ReactNode> = {
  subsea: <path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />,
  topside: <path d="M4 20h16M6 20V11h12v9M9 11V6h6v5M12 6V3" />,
  downhole: <path d="M12 3v14M8 13l4 4 4-4M6 21h12" />,
  "industrial-gas": (
    <path d="M9 3h6M10 3v3M14 3v3M7 9a2 2 0 0 1 2-3h6a2 2 0 0 1 2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" />
  ),
  "high-pressure-systems": <path d="M5 17a8 8 0 1 1 14 0M12 13l4-4" />,
  contact: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
};

function Icon({ name }: { name: string }) {
  return (
    <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full border border-white/30 transition-colors duration-300 group-hover:border-brass group-hover:bg-brass">
      <svg
        viewBox="0 0 24 24"
        width="30"
        height="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {icons[name]}
      </svg>
    </span>
  );
}

// Icon and name, a rule, then a small label beside the detail: the label sits
// under the icon and the detail lines up with the name.
const rowGrid = "grid grid-cols-[72px_minmax(0,1fr)] gap-x-[clamp(1.5rem,3vw,3.5rem)]";

function row(ind: Industry) {
  return (
    <li key={ind.slug} className="group pb-14 md:pb-16">
      <div className={`${rowGrid} items-center border-b border-white/20 pb-5`}>
        <Icon name={ind.slug} />
        <h3 className="text-[clamp(1.35rem,1.5vw,1.7rem)] leading-tight">{ind.name}</h3>
      </div>
      <div className={`${rowGrid} pt-6`}>
        <span className="pt-1 text-[15px] text-white/45">Uses</span>
        <p className="text-[clamp(1.1rem,1.3vw,1.45rem)] leading-snug text-white/90">
          {ind.applications.join(", ")}
        </p>
      </div>
    </li>
  );
}

export function Intro() {
  const list = picks.flatMap((slug) => industries.filter((i) => i.slug === slug));

  return (
    <section className="overflow-hidden bg-black py-24 text-white md:py-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <h2 className="display-light max-w-[16ch] text-[clamp(2.6rem,6vw,5.6rem)]">
          From the seabed <span className="text-white/40">to the gas plant.</span>
        </h2>
        <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/60 md:ml-[42%]">
          Low-flow, high-pressure control valves for duties where quality,
          reliability and safety are critical, and where demands for higher
          pressures keep pushing what a valve has to do.
        </p>
      </div>

      {/* Industries down both sides, running the full width of the page, with
          a manifold turning in the dark between them. */}
      <div className="mt-16 grid px-5 md:px-[clamp(1.25rem,2vw,2.5rem)] lg:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
        <ul className="relative z-10">{list.slice(0, 3).map(row)}</ul>

        <div aria-hidden className="relative hidden items-center lg:flex">
          <div className="relative -mx-[6%] w-[112%]">
            <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(54,165,66,0.28),transparent)] blur-2xl" />
            <div className="relative [mask-image:radial-gradient(ellipse_55%_60%_at_50%_50%,#000_45%,transparent_100%)] brightness-[0.62] contrast-[1.2] saturate-0">
              <ValveSpin model="manifold" mode="auto" className="aspect-[1000/834] w-full" />
            </div>
          </div>
        </div>

        <ul className="relative z-10">
          {list.slice(3).map(row)}
          <li className="group">
            <div className={`${rowGrid} items-center border-b border-white/20 pb-5`}>
              <Icon name="contact" />
              <h3 className="text-[clamp(1.35rem,1.5vw,1.7rem)] leading-tight">Something else?</h3>
            </div>
            <div className={`${rowGrid} pt-6`}>
              <span />
              <div className="flex items-start justify-between gap-6">
                <p className="max-w-sm text-[15px] leading-relaxed text-white/50">
                  We also build for petrochemical, power generation, water
                  hydraulics and fuel systems. Tell us the duty and our
                  engineers will suggest a valve.
                </p>
                <Link
                  href="/contact"
                  aria-label="Talk to an engineer"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-[6px] bg-brass-bright text-white transition-colors hover:bg-brass-deep"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path d="M4 12 12 4M6 4h6v6" />
                  </svg>
                </Link>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
