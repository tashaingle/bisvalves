import Image from "next/image";
import { PillButton } from "./PillButton";

const stages = [
  { title: "Design", copy: "Our own hydraulics engineers, from small modifications to new valves and manifolds." },
  { title: "Machining", copy: "CNC mill-turn in stainless, super duplex, Monel, Inconel, Hastelloy and titanium." },
  { title: "Assembly", copy: "Standard, prototype and batch builds from strategic stocks of common parts." },
  { title: "Testing", copy: "Hydraulic proof testing to 1,379 bar, plus hyperbaric and environmental tests." },
];

// A pale panel set into the dark page, with a heading split across it.
export function Heritage() {
  return (
    <section className="bg-black px-2 md:px-3">
      <div className="relative overflow-hidden rounded-[14px] bg-[#e8ebe7] text-ink">
        <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-10 md:px-10 md:pt-24">
          <h2 className="display-light grid text-[clamp(2.6rem,6vw,5.6rem)]">
            <span className="text-ink/40">Designed, machined</span>
            <span className="md:justify-self-end">and tested in Dorset</span>
          </h2>

          <div className="mt-12 grid items-center gap-10 lg:mt-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="max-w-md text-[17px] leading-relaxed text-ink/70">
                BiS started in 1971 as Bournemouth Industrial Supplies. Every
                stage now happens across our two sites near Wimborne, so one
                team is responsible for a valve from the first drawing to the
                test certificate.
              </p>
              <PillButton href="/capabilities" className="mt-8">
                How we work
              </PillButton>
            </div>
            <div className="relative lg:col-span-7">
              <Image
                src="/images/bis/bis-valves-group.webp"
                alt="A selection of BiS stainless steel valves"
                width={998}
                height={1500}
                sizes="(min-width: 1024px) 460px, 90vw"
                className="mx-auto aspect-[4/5] w-full max-w-[460px] rounded-[12px] object-cover object-[50%_40%] shadow-[0_30px_60px_-20px_rgba(15,26,18,0.35)]"
              />
            </div>
          </div>
        </div>

        <ol className="grid border-t border-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s) => (
            <li
              key={s.title}
              className="border-ink/10 px-5 py-8 max-lg:border-b sm:odd:border-r md:px-10 lg:border-r lg:last:border-r-0"
            >
              <p className="text-2xl font-medium">{s.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{s.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
