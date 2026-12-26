import Link from "next/link";
import Icon from "@/components/Icon";
import { product } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative isolate mx-auto max-w-6xl px-6 py-32 text-center">
      <div className="bg-grid-light pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_55%_60%_at_50%_50%,black,transparent)]" />
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
        Error 404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink md:text-5xl">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-600">
        This website is a single-page site. Return home to explore Kumtluang and {product.name}.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand"
        >
          Back to top <Icon name="arrow" className="h-4 w-4" />
        </Link>
        <Link
          href="/#product"
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-wh-blue/40"
        >
          Explore {product.name}
        </Link>
      </div>
    </section>
  );
}
