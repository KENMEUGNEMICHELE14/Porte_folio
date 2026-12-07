"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ImageSlot from "./ImageSlot";
import { useLanguage } from "@/i18n/LanguageProvider";
import { messages } from "@/i18n/content";

interface ImageGalleryProps {
  images?: string[];
  alt: string;
  hint?: string;
  className?: string;
  fit?: "cover" | "contain";
}

export default function ImageGallery({
  images = [],
  alt,
  hint,
  className = "",
  fit = "cover",
}: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { language } = useLanguage();
  const copy = messages[language].imageSlot;

  // Si aucune image n'est fournie, on affiche le cadre vide habituel
  if (!images || images.length === 0) {
    return <ImageSlot alt={alt} hint={hint} className={className} />;
  }

  // S'il n'y a qu'une seule image, pas besoin de boutons de défilement
  if (images.length === 1) {
    if (fit === "contain") {
      return (
        <div className={`relative overflow-hidden ${className}`}>
          {/* Blurred backdrop fills the standard frame while the full image stays undistorted. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[0]}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[0]}
            alt={alt}
            className="relative z-10 h-full w-full object-contain"
          />
        </div>
      );
    }
    return <ImageSlot src={images[0]} alt={alt} className={className} fit={fit} />;
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`group relative ${className}`}>
      {/* Image actuelle */}
      <ImageSlot
        src={images[currentIndex]}
        alt={`${alt} - photo ${currentIndex + 1}`}
        className="h-full w-full"
        fit={fit}
      />

      {/* Bouton Précédent */}
      <button
        type="button"
        onClick={prevImage}
        aria-label={copy.previous}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white opacity-0 transition hover:bg-black/80 group-hover:opacity-100"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Bouton Suivant */}
      <button
        type="button"
        onClick={nextImage}
        aria-label={copy.next}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white opacity-0 transition hover:bg-black/80 group-hover:opacity-100"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Petits points indicateurs en bas */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/60 px-2.5 py-1">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`${copy.goTo} ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === currentIndex ? "w-4 bg-sky-400" : "w-2 bg-slate-400/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}