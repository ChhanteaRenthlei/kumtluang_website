import { site } from "@/lib/site";

export default function Footer() {
  const registrations = [
    site.cin ? { label: "CIN", value: site.cin } : null,
    site.gstin ? { label: "GSTIN", value: site.gstin } : null,
    site.duns ? { label: "D-U-N-S", value: site.duns } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <footer className="bg-wh-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a
              href="/#top"
              className="inline-block text-sm font-semibold text-white transition hover:text-blue-200"
            >
              {site.legalName}
            </a>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              {site.address}
            </p>
          </div>

          <a
            href="/#top"
            className="shrink-0 text-xs font-medium text-slate-300 transition hover:text-white"
          >
            Back to top ↑
          </a>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[11.5px] text-slate-400 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tabular-nums">
            {registrations.map((reg) => (
              <span key={reg.label} className="text-slate-300/90">
                <span className="text-slate-500">{reg.label}: </span>
                {reg.value}
              </span>
            ))}
          </div>

          <p className="shrink-0 text-slate-500">
            © {site.year} {site.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
