"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";
import { messages } from "@/i18n/content";

const links = [
  { href: "#home", key: "home" },
  { href: "#about", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#education", key: "education" },
  { href: "#certifications", key: "certifications" },
  { href: "#projects", key: "projects" },
  { href: "#experience", key: "experience" },
  { href: "#competitions", key: "competitions" },
  { href: "#engagement", key: "engagement" },
  { href: "#contact", key: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { language, setLanguage, theme, setTheme } = useLanguage();
  const copy = messages[language].nav;

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5" aria-label={copy.navigation}>
        <a href="#home" className="font-display text-lg font-bold text-white">
          {profile.firstName.charAt(0)}.{profile.lastName.charAt(0)}
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  active === l.href ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {copy[l.key as keyof typeof copy]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-full border border-slate-700 p-2 text-slate-200 transition hover:border-sky-500 hover:text-white"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? copy.switchToLightTheme : copy.switchToDarkTheme}
            title={theme === "dark" ? copy.switchToLightTheme : copy.switchToDarkTheme}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
          </button>
          <button
            type="button"
            className="rounded-full border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-sky-500 hover:text-white"
            onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
            aria-label={copy.switchLanguage}
          >
            {language === "fr" ? "EN" : "FR"}
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-300 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? copy.closeMenu : copy.openMenu}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-800 bg-ink px-5 py-3 xl:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-slate-300 hover:bg-slate-800"
              >
                {copy[l.key as keyof typeof copy]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
