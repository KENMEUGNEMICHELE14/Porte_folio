"use client";

import { profile } from "@/data/profile";
import SocialLinks from "@/components/ui/SocialLinks";
import { useLanguage } from "@/i18n/LanguageProvider";
import { messages } from "@/i18n/content";

export default function Footer() {
  const { language } = useLanguage();
  return (
    <footer className="border-t border-slate-800 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center">
        <SocialLinks />
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName}. {messages[language].footer}
        </p>
      </div>
    </footer>
  );
}
