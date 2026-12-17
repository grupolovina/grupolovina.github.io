import { ArrowUpRight, Instagram, Youtube } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { RECRUITMENT_URL, type Site } from "@/data/sites";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";
import { MenuDialog } from "./MenuDialog";
import { DirectionsDialog } from "./DirectionsDialog";
import { TikTokIcon } from "./Icons";

export function RestaurantPage({ site }: { site: Site }) {
  const social = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground";
  const [menuOpen, setMenuOpen] = useState(false);
  const [directionsOpen, setDirectionsOpen] = useState(false);
  return (
    <div className={`${site.theme === "rancho" ? "theme-rancho" : ""} min-h-screen font-sans bg-background text-foreground`}>
      <div className="fixed right-4 top-4 z-10"><ThemeToggle /></div>
      <main className="mx-auto flex max-w-md flex-col items-center px-5 pb-10 pt-14 animate-fade-up">
        {site.logoSvg ? (
          <Logo src={site.logoSvg} label={`Logotipo ${site.name}`} className="h-36 w-36 text-foreground" />
        ) : (
          <img
            src={site.logo}
            alt={`Logotipo ${site.name}`}
            width={128}
            height={128}
            className={`h-32 w-32 object-cover shadow-sm ${site.logoRound ? "rounded-full" : "rounded-3xl"}`}
          />
        )}
        <h1 className="mt-6 text-center text-2xl font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-1 eyebrow">{site.location}</p>

        <div className="mt-6 flex gap-3">
          <a href={site.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className={social}><TikTokIcon className="h-4 w-4" /></a>
          <a href={site.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={social}><Instagram className="h-4 w-4" /></a>
          <a href={site.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className={social}><Youtube className="h-4 w-4" /></a>
        </div>

        <ul className="mt-8 flex w-full flex-col gap-3">
          {site.links.map((l, i) => (
            <li key={l.label}>
              {l.href === "menu" ? (
                <button type="button" onClick={() => setMenuOpen(true)} className="link-pill !bg-primary !text-primary-foreground !border-primary">
                  <span>{l.label}</span><ArrowUpRight className="h-4 w-4 opacity-60" />
                </button>
              ) : l.href === "directions" && site.directions ? (
                <button type="button" onClick={() => setDirectionsOpen(true)} className="link-pill">
                  <span>{l.label}</span><ArrowUpRight className="h-4 w-4 opacity-60" />
                </button>
              ) : l.href === "/" ? (
                <Link to="/" className="link-pill"><span>{l.label}</span><ArrowUpRight className="h-4 w-4 opacity-60" /></Link>
              ) : (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={i === 0 ? "link-pill !bg-primary !text-primary-foreground !border-primary" : "link-pill"}
                >
                  <span>{l.label}</span><ArrowUpRight className="h-4 w-4 opacity-60" />
                </a>
              )}
            </li>
          ))}
        </ul>

        {site.showRecruitment && (
          <a href={RECRUITMENT_URL} target="_blank" rel="noreferrer" className="mt-5 text-xs text-muted-foreground underline-offset-4 hover:underline">
            Já pensou em trabalhar conosco?
          </a>
        )}

        <div className="mt-8 w-full overflow-hidden rounded-2xl border border-border">
          <iframe
            title={`Mapa ${site.name}`}
            src={site.map}
            className="block h-64 w-full"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <p className="mt-8 text-xs text-muted-foreground">Copyright | {site.name} © 2026</p>
      </main>
      <MenuDialog slug={site.slug} open={menuOpen} onOpenChange={setMenuOpen} />
      {site.directions && <DirectionsDialog siteName={site.name} directions={site.directions} open={directionsOpen} onOpenChange={setDirectionsOpen} />}
    </div>
  );
}
