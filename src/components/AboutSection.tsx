import { SITE_DATA } from "@/data/futurixx";

interface AboutSectionProps {
  isLight?: boolean;
}

export default function AboutSection({ isLight = false }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className={`py-24 text-[#0D0F14] transition-colors duration-300 ${
        isLight ? "bg-[#ECEEF3]" : "bg-[#F5F6F8]"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs tracking-[0.24em] text-[#0D0F14]/55 uppercase">
            {SITE_DATA.about.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0D0F14] sm:text-4xl">
            {SITE_DATA.about.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#0D0F14]/75 sm:text-lg">
            {SITE_DATA.about.body}
          </p>
          <p className="mt-2 text-sm text-[#0D0F14]/60">
            {SITE_DATA.about.secondary}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SITE_DATA.about.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-[#0D0F14]/10 bg-white p-7 shadow-sm"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-[#0D0F14]/45">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#0D0F14]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0D0F14]/70">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
