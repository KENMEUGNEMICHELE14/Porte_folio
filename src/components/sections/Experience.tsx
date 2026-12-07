 "use client";

import { MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import Section from "@/components/ui/Section";
import ImageSlot from "@/components/ui/ImageSlot";
import { useLanguage } from "@/i18n/LanguageProvider";
import { englishContent, messages, translateTag } from "@/i18n/content";

/** ➜ Section EXPÉRIENCE — données : src/data/experience.ts */
export default function Experience() {
  const { language } = useLanguage();
  const copy = messages[language].experience;
  return (
    <Section
      id="experience"
      title={copy.title}
      subtitle={copy.subtitle}
      alt
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {experience.map((e) => (
          <article key={e.id} className="card grid gap-6 p-6 md:grid-cols-[1fr_200px]">
            <div>
              <p className="text-sm text-sky-400">
                {language === "en"
                  ? englishContent.experience.items[e.id as keyof typeof englishContent.experience.items]?.period ?? e.period
                  : e.period}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">
                {language === "en"
                  ? englishContent.experience.items[e.id as keyof typeof englishContent.experience.items]?.role ?? e.role
                  : e.role}
              </h3>
              <p className="mt-1 text-slate-300">{e.company}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {language === "en"
                  ? englishContent.experience.items[e.id as keyof typeof englishContent.experience.items]?.location ?? e.location
                  : e.location}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-400 marker:text-sky-500">
                {(language === "en"
                  ? englishContent.experience.items[e.id as keyof typeof englishContent.experience.items]?.bullets ?? e.bullets
                  : e.bullets).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {e.tags && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <li key={t} className="chip">
                      {translateTag(language, t)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <ImageSlot
              src={e.image}
              alt={`${e.company}`}
              hint={`public/images/experience/${e.id}.jpg`}
              className="aspect-[4/3] w-full self-start"
            />
          </article>
        ))}
      </div>
    </Section>
  );
}
