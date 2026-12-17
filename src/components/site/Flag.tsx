import type { Lang } from "@/data/menu/types";

/** Bandeiras em SVG (emoji de bandeira não aparece no Windows). */
export function Flag({ lang, className }: { lang: Lang; className?: string }) {
  const c = className ?? "h-4 w-6";
  if (lang === "pt")
    return (
      <svg viewBox="0 0 30 21" className={c} aria-hidden><rect width="30" height="21" fill="#009c3b" /><path d="M15 2.5 27 10.5 15 18.5 3 10.5z" fill="#ffdf00" /><circle cx="15" cy="10.5" r="4.3" fill="#002776" /></svg>
    );
  if (lang === "en")
    return (
      <svg viewBox="0 0 60 30" className={c} aria-hidden><rect width="60" height="30" fill="#012169" /><path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" /><path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" strokeWidth="2.5" /><path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" /><path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" /></svg>
    );
  if (lang === "es")
    return (
      <svg viewBox="0 0 30 20" className={c} aria-hidden><rect width="30" height="20" fill="#aa151b" /><rect y="5" width="30" height="10" fill="#f1bf00" /></svg>
    );
  return (
    <svg viewBox="0 0 30 20" className={c} aria-hidden><rect width="10" height="20" fill="#002395" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ed2939" /></svg>
  );
}
