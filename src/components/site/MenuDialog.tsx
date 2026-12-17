import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Wine } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Lang } from "@/data/menu/types";
import { menus } from "@/data/menu";
import { Flag } from "./Flag";

const OPTIONS: { lang: Lang; label: string }[] = [
  { lang: "pt", label: "Português" },
  { lang: "en", label: "English" },
  { lang: "es", label: "Español" },
  { lang: "fr", label: "Français" },
];

export function MenuDialog({ slug, open, onOpenChange }: { slug: string; open: boolean; onOpenChange: (o: boolean) => void }) {
  const [visitor, setVisitor] = useState<string>("pt");
  useEffect(() => setVisitor(navigator.language.slice(0, 2).toLowerCase()), []);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl font-sans" translate="no">
        <DialogTitle className="text-center text-lg font-semibold">Cardápios</DialogTitle>
        <DialogDescription className="text-center eyebrow">Menu · Menú · Carte</DialogDescription>
        <ul className="mt-2 flex flex-col gap-2.5">
          {OPTIONS.map((o) => (
            <li key={o.lang}>
              <Link
                to="/cardapio/$slug"
                params={{ slug }}
                search={{ lang: o.lang }}
                className={o.lang === visitor ? "link-pill !border-primary !bg-primary !text-primary-foreground" : "link-pill"}
              >
                <span className="flex items-center gap-3"><Flag lang={o.lang} />{o.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </Link>
            </li>
          ))}
          {menus[slug]?.wines && <li>
            <Link to="/vinhos/$slug" params={{ slug }} className="link-pill">
              <span className="flex items-center gap-3"><Wine className="h-4 w-4" />Carta de vinhos</span>
              <ArrowUpRight className="h-4 w-4 opacity-60" />
            </Link>
          </li>}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
