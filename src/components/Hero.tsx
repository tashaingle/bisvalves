import Link from "next/link";
import { ValveSpin } from "./ValveSpin";

// A charcoal panel inset on a white page, with the menu inside it, a
// two-weight uppercase headline, and the 3BC25M hanging half out of the
// bottom edge onto the white below. The valve turns as the page scrolls.
export function Hero() {
  return (
    <section className="bg-white">
      <div className="p-2 md:p-3">
        <div className="relative rounded-[16px] bg-[#222] text-white lg:h-[clamp(600px,77svh,780px)]">
          {/* The BiS mark as a faint outline that draws itself, top left. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]">
            <svg viewBox="0 0 600 600" fill="none" className="hero-mark absolute top-[-38%] left-[-6%] h-[120%] w-auto">
              <circle cx="300" cy="320" r="270" pathLength={1} />
              <circle cx="300" cy="112" r="62" pathLength={1} />
            </svg>
          </div>

          <div className="relative mx-auto max-w-[1400px] px-6 pt-[112px] md:px-12 lg:px-[4.5%] lg:pt-[clamp(140px,20svh,190px)]">
            <h1 className="hero-title uppercase">
              <span className="block font-normal tracking-[0.04em] whitespace-nowrap text-white/80">Small-bore valves for</span>
              <span className="block font-extrabold tracking-[0.02em] whitespace-nowrap">
                Pressures to <span className="whitespace-nowrap">20,000 psi</span>
              </span>
            </h1>

            <div className="grid gap-8 pt-10 pb-10 lg:grid-cols-2 lg:pt-[clamp(2.5rem,7svh,4.5rem)] lg:pb-0">
              <div className="hero-copy lg:col-start-2">
                <p className="max-w-[36rem] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.35] text-white/85">
                  <strong className="font-extrabold text-white">BiS</strong>{" "}
                  designs, machines and tests stainless steel valves for subsea,
                  topside, downhole and industrial gas service.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link
                    href="/products"
                    className="group inline-flex h-[58px] items-center gap-3 rounded-[5px] bg-white px-7 text-[clamp(0.95rem,1.25vw,1.15rem)] font-extrabold tracking-[0.02em] text-[#1c1c1c] uppercase transition-colors hover:bg-white/85"
                  >
                    Browse products
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      ›
                    </span>
                  </Link>
                  <Link
                    href="/contact"
                    className="text-[clamp(0.85rem,1.05vw,1rem)] font-extrabold tracking-[0.02em] uppercase underline-offset-4 hover:underline"
                  >
                    Or talk to an engineer
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* The valve: left of the copy, hanging off the panel's bottom edge. */}
          <div className="hero-valve relative px-4 pb-6 lg:absolute lg:top-[calc(clamp(140px,20svh,190px)+clamp(4.5rem,10vw,9rem))] lg:left-[-2%] lg:w-[min(58vw,910px)] lg:p-0">
            <ValveSpin
              priority
              turns={0.3}
              alt="The BiS 3BC25M solenoid valve"
              className="mx-auto aspect-[1000/834] w-full max-w-[640px] lg:max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Where the valve lands: a white band with a line of copy beside it. */}
      <div className="mx-auto grid max-w-[1400px] px-6 pt-4 pb-16 md:px-12 lg:min-h-[clamp(240px,32svh,340px)] lg:grid-cols-2 lg:px-[4.5%] lg:pt-12">
        <p className="max-w-[36rem] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.4] text-[#3a3a3a] lg:col-start-2">
          Every valve is designed, machined, assembled and tested across our two
          sites near Wimborne, Dorset. Standard ranges adapt for material,
          seals, porting or pressure when the duty calls for it.
        </p>
      </div>
    </section>
  );
}
