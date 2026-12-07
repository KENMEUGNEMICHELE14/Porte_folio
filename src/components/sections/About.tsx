 "use client";

import { about } from "@/data/about";
import Section from "@/components/ui/Section";
import ImageSlot from "@/components/ui/ImageSlot";
import { useLanguage } from "@/i18n/LanguageProvider";
import { englishContent, messages } from "@/i18n/content";

/** ➜ Section À PROPOS — données : src/data/about.ts */
export default function About() {
  const { language } = useLanguage();
  const copy = messages[language].about;
  const content = englishContent.about;
  const paragraphs = language === "en" ? content.paragraphs : about.paragraphs;
  const highlights = language === "en" ? content.highlights : about.highlights;
  return (
    <Section id="about" title={copy.title} subtitle={copy.subtitle}>
      <div className="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <ImageSlot
          src={about.image}
          alt={messages[language].imageSlot.aboutAlt}
          hint="public/images/profile/about.jpg"
          className="aspect-square w-full"
        />
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">
            {language === "en" ? copy.heading : about.heading}
          </h3>
          <div className="mt-4 space-y-4 leading-relaxed text-slate-400">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    <div className="mt-12">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
        {copy.career}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((h) => {
          const [num, label] = (h.tag ?? "").split("•").map((s) => s.trim());
          return (
            <div key={h.title} className="card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/15 font-display text-lg font-extrabold text-cyan-400 ring-1 ring-cyan-400/40">
                  {num}
                </span>
                {label && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {label}
                  </span>
                )}
              </div>
              <h4 className="mt-3.5 font-display font-semibold text-white">
                {h.title}
              </h4>
              <p className="mt-2 text-sm text-slate-400">{h.text}</p>
            </div>
          );
        })}
      </div>
</div>
    </Section>
  );
}
