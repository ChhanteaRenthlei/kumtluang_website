import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import ProductShowcasePhones from "@/components/ProductShowcasePhones";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";
import { product, services, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* 1. Calm Centered Hero */}
      <section
        id="top"
        className="relative isolate scroll-mt-[72px] overflow-hidden bg-white px-6 pb-20 pt-20 text-center md:pb-24 md:pt-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(13,123,255,0.10),transparent_68%)] blur-2xl"
        />

        <div className="mx-auto max-w-3xl">
          <p className="animate-fade-up font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-wh-blue">
            {site.legalName}
          </p>

          <h1 className="mt-5 animate-fade-up text-[42px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink [animation-delay:80ms] sm:text-6xl lg:text-[68px]">
            Simple software built for real work.
          </h1>

          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-[17px] leading-relaxed text-slate-600 [animation-delay:150ms]">
            We build focused digital products — starting with{" "}
            <span className="font-semibold text-wh-navy">{product.name}</span> — and dependable software for growing businesses.
          </p>

          <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:220ms]">
            <a
              href="#product"
              className="group inline-flex items-center gap-2 rounded-full bg-wh-navy px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-wh-blue"
            >
              See {product.name}
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line-strong bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-wh-blue/40 hover:text-wh-blue"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* 2. Work Hands — Editorial Photo + Twin Floating Phone Showcase */}
      <section
        id="product"
        className="scroll-mt-[72px] border-t border-line bg-white px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <img
              src={product.logo}
              alt="Work Hands"
              width={product.logoWidth}
              height={product.logoHeight}
              className="mx-auto h-11 w-auto object-contain sm:h-12"
            />
            <p className="mt-5 text-[16.5px] leading-relaxed text-slate-600">
              {product.tagline}
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-10">
            <ProductShowcasePhones />
          </Reveal>

          {/* Quiet single-row trade strip */}
          <Reveal delay={120} className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
            {product.trades.map((trade) => (
              <span
                key={trade.name}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-wh-navy"
              >
                <Icon name={trade.icon} className="h-3.5 w-3.5 text-wh-blue" />
                {trade.name}
              </span>
            ))}
            <span className="inline-flex items-center rounded-full border border-dashed border-line-strong px-4 py-2 text-xs font-medium text-slate-500">
              + more trades
            </span>
          </Reveal>
        </div>
      </section>

      {/* 3. Services — Clean Editorial Hairline List */}
      <section
        id="services"
        className="scroll-mt-[72px] border-t border-line bg-surface px-6 py-24 md:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <Reveal className="max-w-xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-wh-blue">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
              Thoughtful engineering, kept simple.
            </h2>
          </Reveal>

          <ol className="mt-12 divide-y divide-line border-y border-line">
            {services.map((service, i) => (
              <Reveal key={service.code} delay={i * 60}>
                <li className="grid gap-3 py-7 md:grid-cols-[80px_280px_1fr] md:items-baseline md:gap-8">
                  <span className="font-mono text-xs font-semibold text-wh-blue">
                    {service.code}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {service.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. About — Calm Split + Studio Photo */}
      <section
        id="about"
        className="scroll-mt-[72px] bg-white px-6 py-24 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-wh-blue">
              About
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-ink md:text-4xl">
              A focused company with a personal touch.
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-slate-600">
              {site.legalName} is a founder-led One Person Company. No agency layers or hand-offs — you work directly with the person building the product and standing behind it.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
              Alongside our own platforms like{" "}
              <a
                href="#product"
                className="font-medium text-wh-blue underline decoration-wh-blue/30 underline-offset-4 hover:text-wh-blue-hover"
              >
                {product.name}
              </a>
              , we partner with teams who value clarity and lasting craft.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
              {[
                ["OPC", "Registered entity"],
                ["Direct", "Founder-led work"],
                ["Steady", "Long-term support"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-sm font-semibold text-ink">{k}</p>
                  <p className="text-xs text-slate-500">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} variant="scale">
            <img
              src="/images/studio-workspace.jpg"
              alt="Sunlit minimalist workspace with oak desk and tall steel-framed windows"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-3xl border border-line object-cover shadow-card"
            />
          </Reveal>
        </div>
      </section>

      {/* 5. Contact */}
      <section
        id="contact"
        className="scroll-mt-[72px] border-t border-line bg-surface px-6 py-24 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-wh-blue">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
              Let’s talk.
            </h2>
            <p className="mt-4 max-w-sm text-[15.5px] leading-relaxed text-slate-600">
              Ask about {product.name}, share a project idea, or just say hello. We reply within one business day.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-ink transition hover:text-wh-blue"
                >
                  {site.email}
                </a>
                <CopyEmailButton email={site.email} />
              </div>
              <p className="text-slate-600">{site.phone}</p>
              <p className="max-w-xs text-slate-500">{site.address}</p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
