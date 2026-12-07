"use client";

import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import Section from "@/components/ui/Section";
import ImageSlot from "@/components/ui/ImageSlot";
import ImageGallery from "@/components/ui/ImageGallery";
import { useLanguage } from "@/i18n/LanguageProvider";
import { englishContent, getEnglishProject, messages, translateTag } from "@/i18n/content";

type Filter = "Tous" | ProjectCategory;
const filters: Filter[] = ["Tous", "IoT & Électronique", "Data & IA", "Full-Stack", "Front-end"];

/** ➜ Section PROJETS — données : src/data/projects.ts */
export default function Projects() {
  const { language } = useLanguage();
  const copy = messages[language].projects;
  const [filter, setFilter] = useState<Filter>("Tous");
  const visible = filter === "Tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section
      id="projects"
      title={copy.title}
      subtitle={copy.subtitle}
    >
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label={copy.filter}>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === f
                ? "border-sky-500 bg-sky-500/15 text-white"
                : "border-slate-700 text-slate-400 hover:text-white"
            }`}
          >
            {f === "Tous"
              ? copy.all
              : language === "en"
                ? englishContent.projects.categories[f as keyof typeof englishContent.projects.categories]
                : f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p) => {
          const translatedProject = getEnglishProject(p.id);
          return (
          <article key={p.id} className="card flex flex-col overflow-hidden">
            <div className="relative">
           
              <ImageGallery
                images={p.image ?? (p.image ? [p.image] : [])}
                alt={
                  language === "en" ? translatedProject?.title ?? p.title : p.title
                }
                hint={`public/images/projects/${p.id}.jpg`}
                className="aspect-video w-full rounded-none border-0 border-b border-slate-800"
                fit={p.id === "diagnostic-tumeur" ? "contain" : "cover"}
              />

              <span
                className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${
                  p.status === "En cours"
                    ? "bg-sky-500 text-accent-contrast"
                    : "bg-emerald-500 text-accent-contrast"
                }`}
              >
                {language === "en"
                  ? p.status === "En cours"
                    ? copy.statusInProgress
                    : copy.statusCompleted
                  : p.status}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm text-sky-400">
                {language === "en" ? englishContent.projects.categories[p.category] : p.category}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">
                {language === "en" ? translatedProject?.title ?? p.title : p.title}
              </h3>
              {p.context && (
                <p className="mt-1 text-sm text-slate-500">
                  {language === "en"
                    ? translatedProject?.context ?? p.context
                    : p.context}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {language === "en"
                  ? translatedProject?.description ?? p.description
                  : p.description}
              </p>

              {p.details && (
                <dl className="mt-4 space-y-3 text-sm">
                  {p.details.map((d) => (
                    <div key={d.label}>
                      <dt className="font-medium text-slate-200">
                        {language === "en"
                          ? translatedProject?.details?.[d.label]?.label ?? d.label
                          : d.label}
                      </dt>
                      <dd className="mt-0.5 text-slate-400">
                        {language === "en"
                          ? translatedProject?.details?.[d.label]?.text ?? d.text
                          : d.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="chip">
                    {translateTag(language, t)}
                  </li>
                ))}
              </ul>

              {(p.github || p.demo) && (
                <div className="mt-5 flex gap-4 pt-1 text-sm">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden /> Code
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden /> {copy.viewOnline}
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </Section>
  );
}
