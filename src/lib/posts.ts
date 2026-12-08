// News and insights. Each post is plain structured content, so a new one is a
// new entry in this list: no CMS or markdown pipeline needed.
//
// Facts in these posts are taken from the product data, certifications and
// quality pages on this site. Check any new figure against a datasheet first.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date, yyyy-mm-dd
  tag: string;
  image: string;
  imageAlt: string;
  body: Block[];
  related: { label: string; href: string }[];
};

export const posts: Post[] = [
  {
    slug: "how-we-test-every-valve-before-dispatch",
    title: "How we test every valve before it leaves Dorset",
    excerpt:
      "Proof, function and leakage tests, in-house hydraulic testing to 1,379 bar, and the metrology behind every BiS valve.",
    date: "2026-12-02",
    tag: "Quality",
    image: "/images/bis/bnv10fc-section.jpg",
    imageAlt: "Sectioned BiS needle valve showing the internal seat and stem",
    body: [
      {
        type: "p",
        text: "Every BiS valve is pressure tested before it is dispatched. It is the simplest promise we make, and the one customers in subsea, topside and downhole service rely on most. This is what that testing involves.",
      },
      { type: "h2", text: "Three tests on every valve" },
      {
        type: "p",
        text: "A typical despatch test has three parts. Each answers a different question about the valve.",
      },
      {
        type: "ul",
        items: [
          "Proof test: the valve is pressurised to 1.5 times its rated working pressure, so it has already seen more than it will see in service.",
          "Function test: the valve is operated to confirm it switches, relieves, checks or meters as its datasheet says it should.",
          "Leakage test: seats and seals are checked for leakage at pressure.",
        ],
      },
      { type: "h2", text: "Testing to 1,379 bar in-house" },
      {
        type: "p",
        text: "Our hydraulic test facility works to 1,379 bar (20,000 psi), the top of our high-pressure check, relief and pilot-operated check ranges. Testing in-house means we do not have to wait on an outside test house, which helps keep lead times short.",
      },
      { type: "h2", text: "The right test medium" },
      {
        type: "p",
        text: "A valve should be tested on a fluid close to the one it will see in service. Our test media include mineral oil, water glycols, demineralised water and nitrogen. Gas testing matters most for soft-seated valves, where gas finds leak paths that liquid will not.",
      },
      { type: "h2", text: "Measured, not assumed" },
      {
        type: "p",
        text: "Testing only confirms what machining has already achieved. Our metrology includes a Renishaw Equator, an Axiom CMM and Taylor Hobson roundness measurement, so seats, bores and stems are checked against the drawing before assembly.",
      },
      { type: "h2", text: "Inside an approved quality system" },
      {
        type: "p",
        text: "All of this sits within our ISO 9001:2015 quality system, approved by Bureau Veritas, which covers design, manufacture, assembly and test. Relief valves are also CE marked as Category IV safety accessories under the Pressure Equipment Directive 2014/68/EU. Copies of our current certificates are available on request.",
      },
    ],
    related: [
      { label: "Quality and certification", href: "/quality" },
      { label: "Check and shuttle valves", href: "/products/check-shuttle-valves" },
      { label: "Request certificates", href: "/contact" },
    ],
  },
  {
    slug: "solenoid-valves-for-hazardous-areas-and-subsea",
    title: "Solenoid valves for hazardous areas and subsea",
    excerpt:
      "Direct-acting or piloted, which coil, and what to tell us when you specify a stainless solenoid valve for ATEX or subsea service.",
    date: "2026-11-18",
    tag: "Technical guide",
    image: "/images/bis/range-cutouts/solenoid-valves.webp",
    imageAlt: "BiS stainless steel solenoid valves",
    body: [
      {
        type: "p",
        text: "A solenoid valve in a control panel is a simple part. A solenoid valve in a Zone 1 area, or on the seabed, has to do the same job with more in its way. These are the decisions that matter when you specify one.",
      },
      { type: "h2", text: "Direct-acting or pilot-operated" },
      {
        type: "p",
        text: "In a direct-acting valve the coil moves the seat itself. That keeps the design simple and lets the valve work from zero pressure, but the force available from the coil limits the size and pressure it can switch. Our 2/3DS range covers direct-acting duty from 16 bar pneumatic valves up to compact valves rated to 10,000 psi on liquid.",
      },
      {
        type: "p",
        text: "In a pilot-operated, or indirect, valve the coil switches a small pilot signal, which then moves a larger balanced poppet. That allows larger ports and higher pressures from a low-power coil. The 2/3EPS25, for example, is a 1/4\" externally piloted balanced poppet valve rated to 10,000 psi on liquid.",
      },
      { type: "h2", text: "Liquid or gas" },
      {
        type: "p",
        text: "Soft-seated valves seal well on gas, but the seat material sets a lower limit. That is why the 2/3DS25 and 2/3DS37 are rated to 6,000 psi on liquid and 3,500 psi on gas. Always tell us the medium as well as the pressure.",
      },
      { type: "h2", text: "Choosing the coil" },
      {
        type: "p",
        text: "For potentially explosive atmospheres we supply ATEX and IECEx coils, including Ex d and Ex emb hazardous-area designs, with coils from 3 watts. Low power matters on battery, solar and intrinsically limited systems, and it keeps coil temperature down. Manual override and reset options are available where an operator needs to act locally.",
      },
      {
        type: "p",
        text: "Subsea solenoid valves are built for the application rather than picked from a table, so we specify them with you and our engineering team. Where a safety-related system needs it, our ST solenoid valves carry CSA certified SIL 3 capability.",
      },
      { type: "h2", text: "What to send us" },
      {
        type: "ul",
        items: [
          "Medium, and whether it is liquid or gas",
          "Maximum working pressure and temperature range",
          "Function: 2-way or 3-way, normally open or normally closed",
          "Port size or flow needed",
          "Hazardous-area zone and coil voltage",
          "Any need for manual override, reset or SIL capability",
        ],
      },
    ],
    related: [
      { label: "Solenoid valves", href: "/products/solenoid-valves" },
      { label: "Actuators and solenoid thrusters", href: "/products/actuators" },
      { label: "Solenoid datasheets", href: "/technical-resources" },
    ],
  },
  {
    slug: "choosing-a-relief-valve-for-high-pressure-service",
    title: "Choosing a relief valve for high-pressure service",
    excerpt:
      "Vent to atmosphere or piped return, cartridge or inline, and the information that gets you the right relief valve first time.",
    date: "2026-11-04",
    tag: "Technical guide",
    image: "/images/bis/range-cutouts/relief-valves.webp",
    imageAlt: "BiS stainless steel relief valves",
    body: [
      {
        type: "p",
        text: "A relief valve is the last line of defence in a pressure system. It sits closed for most of its life and has to open at the right pressure on the day it is needed. Choosing one well comes down to a few clear questions.",
      },
      { type: "h2", text: "Safety relief or relief?" },
      {
        type: "p",
        text: "Our range runs from low-pressure safety relief valves that vent to atmosphere up to high-pressure relief valves with a piped return, rated to 1,379 bar (20,000 psi). Low-pressure designs suit gas and air systems where a discharge to atmosphere is safe. High-pressure hydraulic and chemical injection systems need the discharge piped back to tank or to a safe location.",
      },
      { type: "h2", text: "Set pressure and range" },
      {
        type: "p",
        text: "Choose a valve whose set range places your set pressure comfortably within it, not at either end. Our relief valves cover set pressures from 0.7 psi to 20,000 psi across the range. If your system pressure varies, tell us the normal working pressure as well as the pressure at which the valve must open.",
      },
      { type: "h2", text: "How it fits" },
      {
        type: "ul",
        items: [
          "Inline valves fit straight into tubing or pipework.",
          "Cartridge valves, such as the RL25C to 15,000 psi or the PRV75C to 6,000 psi, fit into a cavity in your own block or manifold.",
          "Manifold-mounted valves, such as the RL25M and RL50M to 15,000 psi, bolt onto a manifold face.",
        ],
      },
      {
        type: "p",
        text: "Cartridge and manifold valves are often the better choice in a packaged system, because every fitting removed is one less leak point.",
      },
      { type: "h2", text: "Materials" },
      {
        type: "p",
        text: "316 stainless steel is our standard. For sour service, seawater or aggressive chemicals we also make relief valves in super duplex, Monel, Inconel, Hastelloy and titanium.",
      },
      { type: "h2", text: "Certification" },
      {
        type: "p",
        text: "Our relief valves are CE marked as Category IV safety accessories under the Pressure Equipment Directive 2014/68/EU, the highest category for safety devices. Our quality system holds approvals H and H1 from Bureau Veritas.",
      },
      { type: "h2", text: "What to send us" },
      {
        type: "ul",
        items: [
          "Fluid, and whether it is liquid or gas",
          "Set pressure and normal working pressure",
          "Required flow at relief",
          "Temperature range",
          "Port size and mounting: inline, cartridge or manifold",
          "Where the discharge goes: atmosphere or piped return",
        ],
      },
    ],
    related: [
      { label: "Relief valves", href: "/products/relief-valves" },
      { label: "Manifolds", href: "/products/manifolds" },
      { label: "Relief valve datasheets", href: "/technical-resources" },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function readingMinutes(post: Post) {
  const words = post.body
    .flatMap((b) => (b.type === "ul" ? b.items : [b.text]))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
