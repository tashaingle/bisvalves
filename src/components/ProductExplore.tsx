import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/products";
import { PillButton } from "./PillButton";

// Cut-out product images on white, each above a bold uppercase name and a
// short line. The images are BiS's own CAD renders from the catalogue
// datasheets; Manifolds is BiS's own manifold render from the Manifold
// Solutions page of their previous site.
const rangeFile: Record<string, string> = { manifolds: "manifolds-bis" };
const rangeImage = (slug: string) =>
  `/images/bis/range-cutouts/${rangeFile[slug] ?? slug}.webp`;

export function ProductExplore() {
  const featured = categories.filter((c) => c.featured);

  return (
    <section className="bg-white py-24 text-ink md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <h2 className="display-light text-[clamp(2.6rem,5.4vw,5rem)]">
            Product <span className="text-ink/40">ranges</span>
          </h2>
          <div className="md:justify-self-end md:text-right">
            <p className="max-w-sm text-ink/60 md:ml-auto">
              Cartridge, in-line and manifold constructions in stainless,
              super duplex, Inconel and titanium.
            </p>
            <PillButton href="/products" className="mt-6">
              Search the catalogue
            </PillButton>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-16 md:mt-24 lg:grid-cols-4 lg:gap-y-24">
          {featured.map((cat) => (
            <li key={cat.slug}>
              <Link href={`/products/${cat.slug}`} className="group block text-center">
                <div className="relative mx-auto aspect-[10/7] max-w-[250px]">
                  <Image
                    src={rangeImage(cat.slug)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 250px, 45vw"
                    className="object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-8 text-[clamp(1.05rem,1.55vw,1.4rem)] leading-tight font-extrabold tracking-[0.03em] text-balance uppercase transition-colors group-hover:text-brass-bright">
                  {cat.name}
                </h3>
                <p className="mx-auto mt-3 max-w-[16rem] text-[15px] leading-relaxed text-ink/60">
                  {cat.tagline}
                </p>
                <p className="mt-2 text-[13px] font-medium text-brass-bright tabular-nums">
                  {cat.pressure}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
