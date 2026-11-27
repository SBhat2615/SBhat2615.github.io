import { Section } from "@/components/section";
import { capabilities } from "@/lib/content";

export function CapabilitiesSection() {
  return (
    <Section id="capabilities" title="Core capabilities" tone="base">
      <div className="flex items-end justify-between gap-6">
        <p className="max-w-xl text-base leading-7 text-muted-foreground">
          The systems I build most often, and the outcomes they are designed to deliver.
        </p>
        <p className="hidden shrink-0 font-mono text-xs tracking-wide text-saffron sm:block">
          Scroll to explore →
        </p>
      </div>

      <div
        aria-label="Core capabilities"
        className="mt-8 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:-mx-8 md:px-8"
      >
        {capabilities.map((capability, index) => (
          <article
            key={capability.title}
            className="flex min-h-80 w-[min(82vw,21rem)] shrink-0 snap-start flex-col rounded-xl border border-border bg-card p-6"
          >
            <p className="font-mono text-xs tracking-[0.2em] text-saffron">
              0{index + 1}
            </p>
            <h3 className="mt-5 font-display text-2xl tracking-tight text-foreground">
              {capability.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {capability.summary}
            </p>
            <ul aria-label={`${capability.title} tools`} className="mt-6 flex flex-wrap gap-2">
              {capability.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] tracking-wide text-secondary-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-border pt-5 text-sm leading-relaxed text-foreground">
              {capability.proof}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-1 font-mono text-xs tracking-wide text-saffron sm:hidden">Swipe to explore →</p>
    </Section>
  );
}
