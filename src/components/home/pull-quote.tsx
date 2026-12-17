import { cn } from "cn"

const roles = [
  { who: "You", does: "send a sketch or tech pack" },
  { who: "EdenTex", does: "matches, samples, checks", highlight: true },
  { who: "Partner factory", does: "makes your order" },
] as const

/** Sand callout band: "What a buying house does". */
export function PullQuote() {
  return (
    <section aria-labelledby="buying-house-title" className="bg-sand py-[72px] md:py-[110px]">
      <div className="container-site grid items-end gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-[72px]">
        <div>
          {/* Small text on sand uses teal-dark for contrast (HANDOFF.md) */}
          <h2 id="buying-house-title" className="label-mono text-teal-dark">
            What a buying house does
          </h2>
          <blockquote className="mt-7 text-[40px] leading-[1.04] font-light tracking-[-0.035em] md:text-[56px] lg:text-[64px]">
            {/* Both quote marks hang outside, so the words line up with the text around them */}
            <p className="relative">
              <span className="absolute right-full">“</span>We don&apos;t own factories,{" "}
              <span className="serif-accent text-teal-dark">and we say so up front.</span>
              <span className="absolute">”</span>
            </p>
          </blockquote>
        </div>

        <div>
          <p className="text-lg leading-[1.55] text-on-sand md:text-xl">
            We pick the partner factory that makes your style best, then follow it every day until
            it ships. You deal with one company, not six.
          </p>
          <ol className="mt-7 border-b border-ink/18 text-[17px]">
            {roles.map((r) => (
              <li key={r.who} className="flex justify-between gap-4 border-t border-ink/18 py-3.5">
                <span className={cn("highlight" in r && "font-medium text-teal-dark")}>{r.who}</span>
                <span className="text-right text-on-sand">{r.does}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
