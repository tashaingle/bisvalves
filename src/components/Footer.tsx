import Link from "next/link";
import { Logo } from "./Logo";
import { site, nav } from "@/lib/site";
import { categories } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:grid-cols-2 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo size="md" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/55">
            Specialist UK manufacturer of small-bore stainless steel pressure and
            flow control valves for the world&apos;s most demanding environments.
          </p>
        </div>
        <div className="lg:col-span-2">
          <p className="text-[13px] font-medium text-white/40">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[15px] text-white/55 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quality" className="text-[15px] text-white/55 hover:text-white">
                Quality
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[13px] font-medium text-white/40">
            Product ranges
          </p>
          <ul className="mt-4 columns-1 space-y-2 sm:columns-1">
            {categories
              .filter((c) => c.featured)
              .map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="text-[15px] text-white/55 hover:text-white"
                  >
                    {c.short}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[13px] font-medium text-white/40">
            Head office
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-white/55">
            {site.offices[0].lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <a
            href={site.phoneHref}
            className="mt-4 block text-[15px] text-white tabular-nums hover:text-white"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="block text-[15px] text-white hover:text-white"
          >
            {site.email}
          </a>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 text-[14px] whitespace-nowrap text-white/55">
            {site.hours.map((h) => (
              <div key={h.days} className="contents">
                <dt>{h.days}:</dt>
                <dd className="tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-5 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {site.legal}. Registered company no.{" "}
            {site.companyNo}.
          </p>
          <p>
            Sister company{" "}
            <a href={site.sister.href} className="text-brass hover:underline">
              {site.sister.name}
            </a>{" "}
            · industrial gas &amp; oxygen service.
          </p>
        </div>
      </div>
    </footer>
  );
}
