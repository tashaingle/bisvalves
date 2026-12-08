import Image from "next/image";

// How a valve is tested, in the style of a lab's measurement examples: a line
// drawing of the valve held on the left while cards scroll past on the right.
// The charts show the shape of each stage, not recorded data, so they carry no
// values beyond the ones BiS states (proof to typically 1.5x rated pressure).

type Stage = {
  label: string;
  title: string;
  body: string;
  chart: React.ReactNode;
};

const W = 520;
const H = 220;
const L = 70; // left margin for axis labels
const B = 190; // baseline

function Frame({ y, x = "Time", children }: { y: [number, string][]; x?: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} className="h-auto w-full" role="img" aria-hidden>
      {/* Grid */}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`v${i}`} x1={L + i * 55} x2={L + i * 55} y1={20} y2={B} className="stroke-brass/12" />
      ))}
      {y.map(([v]) => (
        <line key={`h${v}`} x1={L} x2={W - 10} y1={v} y2={v} className="stroke-brass/20" strokeDasharray="3 4" />
      ))}
      <line x1={L} x2={W - 10} y1={B} y2={B} className="stroke-ink/30" />
      <line x1={L} x2={L} y1={20} y2={B} className="stroke-ink/30" />
      {y.map(([v, t]) => (
        <text key={`t${v}`} x={L - 10} y={v + 4} textAnchor="end" className="fill-ink/50 font-mono text-[11px]">
          {t}
        </text>
      ))}
      <text x={W - 10} y={B + 22} textAnchor="end" className="fill-ink/45 font-mono text-[11px]">
        {x} →
      </text>
      {children}
    </svg>
  );
}

const stages: Stage[] = [
  {
    label: "01",
    title: "Hydraulic proof test",
    body: "Every valve is proof tested on the hydraulic test rig, typically to 1.5× its maximum working pressure. The rig in Dorset goes up to 1,379 bar (20,000 psi).",
    chart: (
      <Frame y={[[B, "0"], [100, "MWP"], [55, "1.5× MWP"]]}>
        <path
          d={`M${L} ${B} L${L + 90} ${B} L${L + 170} 55 L${L + 330} 55 L${L + 380} ${B} L${W - 10} ${B}`}
          className="test-line fill-none stroke-brass-bright"
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength={1}
        />
        <text x={L + 250} y={45} textAnchor="middle" className="fill-ink font-mono text-[11px]">
          hold
        </text>
      </Frame>
    ),
  },
  {
    label: "02",
    title: "Function test",
    body: "After the proof test, each valve is function tested: operated on the bench to check it does what it is specified to do.",
    chart: (
      <Frame y={[[150, "Closed"], [60, "Open"]]} x="Cycles">
        <path
          d={`M${L} 150 ${Array.from({ length: 4 }, (_, i) => {
            const x = L + 20 + i * 105;
            return `L${x} 150 L${x} 60 L${x + 52} 60 L${x + 52} 150`;
          }).join(" ")} L${W - 10} 150`}
          className="test-line fill-none stroke-brass-bright"
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength={1}
        />
      </Frame>
    ),
  },
  {
    label: "03",
    title: "Leak test",
    body: "Valves are leak tested on oil, water glycol, demineralised water or nitrogen. Hyperbaric and environmental testing is available as well.",
    chart: (
      <Frame y={[[B, "0"], [80, "Test"]]}>
        <path
          d={`M${L} ${B} L${L + 60} ${B} L${L + 110} 80 L${W - 10} 80`}
          className="test-line fill-none stroke-brass-bright"
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength={1}
        />
        <text x={L + 280} y={70} textAnchor="middle" className="fill-ink font-mono text-[11px]">
          pressure held
        </text>
      </Frame>
    ),
  },
];

export function TestSequence() {
  return (
    <section className="bg-black px-2 pt-2 md:px-3 md:pt-3">
      <div className="rounded-[16px] bg-[#edf3ee] text-ink">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[13px] tracking-[0.12em] text-brass-bright uppercase">Testing</p>
            <h2 className="display-light mt-4 text-[clamp(2.4rem,4.6vw,4.2rem)]">
              Every valve,
              <span className="block text-ink/40">tested before it ships</span>
            </h2>
            <Image
              src="/images/bis/valve-lineart.webp"
              alt="Line drawing of the BiS 3BC25M solenoid valve"
              width={1400}
              height={1170}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="mt-6 h-auto w-full max-w-[620px]"
            />
          </div>

          <ol className="grid gap-4 self-start lg:pt-[18svh] lg:pb-[10svh]">
            {stages.map((s) => (
              <li key={s.title} className="rounded-[12px] bg-white p-6 shadow-[0_1px_0_rgba(15,26,18,0.06)] md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium md:text-2xl">{s.title}</h3>
                  <span className="font-mono text-[12px] text-ink/40">{s.label}</span>
                </div>
                <div className="mt-6">{s.chart}</div>
                <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{s.body}</p>
              </li>
            ))}
            <li className="px-2 font-mono text-[11px] text-ink/45">
              Charts show the typical sequence of each test, not recorded data.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
