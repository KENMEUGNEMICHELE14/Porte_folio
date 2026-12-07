 "use client";

import { ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import Section from "@/components/ui/Section";
import ImageSlot from "@/components/ui/ImageSlot";
import { useLanguage } from "@/i18n/LanguageProvider";
import { englishContent, messages } from "@/i18n/content";

/** ➜ Section CERTIFICATIONS — données : src/data/certifications.ts */
export default function Certifications() {
  const { language } = useLanguage();
  const copy = messages[language].certifications;
  return (
    <Section
      id="certifications"
      title={copy.title}
      subtitle={copy.subtitle}
      alt
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <article key={c.id} className="card overflow-hidden">
            <ImageSlot
              src={c.image}
              alt={
                language === "en"
                  ? englishContent.certifications.items[c.id as keyof typeof englishContent.certifications.items]?.title ?? c.title
                  : c.title
              }
              hint={`public/images/certifications/${c.id}.png`}
              className="aspect-[4/3] w-full rounded-none border-0 border-b border-slate-800"
              fit="contain"
            />
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-white">
                {language === "en"
                  ? englishContent.certifications.items[c.id as keyof typeof englishContent.certifications.items]?.title ?? c.title
                  : c.title}
              </h3>
              <p className="mt-1 text-sm text-sky-400">
                {language === "en" && c.id === "matlab"
                  ? englishContent.certifications.items.matlab.source
                  : c.source}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {language === "en"
                  ? englishContent.certifications.items[c.id as keyof typeof englishContent.certifications.items]?.description ?? c.description
                  : c.description}
              </p>
              {c.verifyUrl && (
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
                >
                  {copy.verify}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
