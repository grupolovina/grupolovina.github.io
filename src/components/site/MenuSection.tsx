import { User } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { dishPhoto } from "@/data/menu/photos";
import { brl, type Lang, type Section } from "@/data/menu/types";
import { tr } from "@/data/menu/i18n";
import { Button } from "@/components/ui/button";

const baseClasses = ["drink-base-1", "drink-base-2", "drink-base-3", "drink-base-4", "drink-base-5"];

const id = (s: string) => s.normalize("NFD").replace(/[^\w]+/g, "-").toLowerCase();
export const sectionId = id;

export function MenuSection({ s, lang, photos = false }: { s: Section; lang: Lang; photos?: boolean }) {
  const t = (x: string, v?: string | number) => tr(x, lang, v);
  const [open, setOpen] = useState<{ src: string; name: string } | null>(null);
  return (
    <section id={id(s.t)} className="scroll-mt-32 pt-10">
      <h2 className="text-xl font-light tracking-tight sm:text-2xl">{t(s.t)}</h2>
      {s.intro && <p className="mt-2 text-sm text-muted-foreground">{t(s.intro)}</p>}
      {s.bases && (
        <ol className="mt-4 flex flex-wrap gap-2 text-xs">
          {s.bases.map((b, i) => <li key={b} className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${baseClasses[i] ?? "bg-muted"}`} aria-hidden="true" /><span className="opacity-50">{i + 1}.</span> {t(b)}</li>)}
        </ol>
      )}
      <ul className="mt-4 divide-y divide-border">
        {s.items.map((it, k) => (
          <li key={it.n + k} className="flex gap-3 py-4">
            {(() => {
              const src = it.img ?? (photos ? dishPhoto(it.n, s.t) : undefined);
              return src ? (
                <Button variant="ghost" type="button" onClick={() => setOpen({ src, name: t(it.n) })} aria-label={t(it.n)}
                  className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-muted p-0 transition-transform active:scale-95">
                  <img src={src} alt="" loading="lazy" decoding="async" width={56} height={56} className="h-full w-full object-cover" />
                </Button>
              ) : null;
            })()}
            <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <p className="min-w-0 break-words font-medium">
                {t(it.n)}
                {it.q && <span className="ml-1.5 text-sm font-normal text-muted-foreground">({t(it.q)})</span>}
                {it.brand && <span className="ml-2 inline-block border-b border-current text-xs font-semibold">{it.brand}</span>}
                {it.people && (
                  <span className="ml-2 inline-flex translate-y-0.5 text-muted-foreground" aria-label={t("Serve {v} pessoas", it.people)}>
                    {Array.from({ length: it.people }).map((_, i) => <User key={i} className="h-3.5 w-3.5" />)}
                  </span>
                )}
              </p>
              {it.p !== undefined && <span className="shrink-0 text-sm font-semibold tabular-nums">{brl(it.p)}</span>}
            </div>
            {it.d && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(it.d)}</p>}
            {it.opts && (
              <div className="mt-2">
                {it.choose && <p className="eyebrow mb-1">{t(it.choose)}</p>}
                <ul className="space-y-1 text-sm">
                  {it.opts.map((o) => (
                    <li key={o.l} className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{o.p === undefined ? "· " : ""}{t(o.l)}</span>
                      {o.p !== undefined && <span className="shrink-0 tabular-nums">{brl(o.p)}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {it.dg && (
              <div className="mt-2 flex gap-5 text-sm">
                {it.dg[0] !== null && <span><span className="text-muted-foreground">{t("Dose")}</span> <span className="tabular-nums">{brl(it.dg[0])}</span></span>}
                {it.dg[1] !== null && <span><span className="text-muted-foreground">{t("Garrafa")}</span> <span className="tabular-nums">{brl(it.dg[1])}</span></span>}
              </div>
            )}
            {it.b && s.bases && (
              <ul className="mt-2 grid grid-cols-5 gap-1 text-center text-xs">
                {it.b.map((v, i) => (
                  <li key={i} className="rounded-lg bg-muted px-1 py-1.5" title={t(s.bases?.[i] ?? "")} aria-label={`${t(s.bases?.[i] ?? "")}: ${brl(v)}`}>
                    <span className={`mx-auto mb-1 block h-1 w-5 rounded-full ${baseClasses[i] ?? "bg-muted"}`} aria-hidden="true" />
                    <span className="block opacity-50">{i + 1}</span><span className="tabular-nums">{brl(v)}</span>
                  </li>
                ))}
              </ul>
            )}
            </div>
          </li>
        ))}
      </ul>
      {s.extras && (
        <div className="mt-2 rounded-2xl border border-border p-4 text-sm">
          <p className="font-medium">{t(s.extrasTitle ?? "")}</p>
          {s.extras.map((e) => <p key={e.l} className="mt-1 flex justify-between text-muted-foreground"><span>{t(e.l)}</span><span className="tabular-nums">+ {brl(e.p ?? 0)}</span></p>)}
        </div>
      )}
      {s.note && <p className="mt-2 flex justify-between text-sm text-muted-foreground"><span>{t(s.note.l)}</span><span className="tabular-nums">{brl(s.note.p ?? 0)}</span></p>}
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-md overflow-hidden p-0">
          <DialogTitle className="sr-only">{open?.name}</DialogTitle>
          {open && <img src={open.src} alt={open.name} className="aspect-square w-full object-cover" />}
          <p className="px-5 pb-5 text-center font-medium">{open?.name}</p>
        </DialogContent>
      </Dialog>
    </section>
  );
}
