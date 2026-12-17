import { useEffect, useState } from "react";
import { Languages, X } from "lucide-react";

/**
 * Sugere traduzir o site para o idioma do navegador do visitante (Google Tradutor).
 * Nada é carregado para quem fala português ou recusa a sugestão.
 */
const COPY: Record<string, { q: string; yes: string; no: string; back: string }> = {
  en: { q: "This site is in Portuguese. Translate it to {l}?", yes: "Translate", no: "No, thanks", back: "Original (Português)" },
  es: { q: "Este sitio está en portugués. ¿Traducirlo al {l}?", yes: "Traducir", no: "No, gracias", back: "Original (Português)" },
  fr: { q: "Ce site est en portugais. Le traduire en {l} ?", yes: "Traduire", no: "Non, merci", back: "Original (Português)" },
  de: { q: "Diese Seite ist auf Portugiesisch. Auf {l} übersetzen?", yes: "Übersetzen", no: "Nein, danke", back: "Original (Português)" },
  it: { q: "Questo sito è in portoghese. Tradurlo in {l}?", yes: "Traduci", no: "No, grazie", back: "Original (Português)" },
};
const KEY = "lang-suggest-dismissed";

function readCookie() {
  return document.cookie.match(/(?:^|; )googtrans=([^;]+)/)?.[1];
}
function setCookie(v: string | null) {
  const host = location.hostname;
  const exp = v ? "" : ";expires=Thu, 01 Jan 1970 00:00:00 GMT";
  for (const d of ["", `;domain=${host}`, `;domain=.${host}`]) document.cookie = `googtrans=${v ?? ""};path=/${d}${exp}`;
}

declare global {
  interface Window { googleTranslateElementInit?: () => void; google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } } }
}

function loadTranslator() {
  if (document.getElementById("gt-script")) return;
  // Evita que o React quebre quando o tradutor troca nós de texto.
  const proto = Node.prototype as unknown as Record<string, (...a: Node[]) => Node>;
  const rm = proto["removeChild"]!, ins = proto["insertBefore"]!;
  proto["removeChild"] = function (this: Node, c: Node) { return c.parentNode === this ? rm.call(this, c) : c; };
  proto["insertBefore"] = function (this: Node, n: Node, r: Node) { return r && r.parentNode !== this ? n : ins.call(this, n, r); };
  window.googleTranslateElementInit = () => { new window.google!.translate.TranslateElement({ pageLanguage: "pt", autoDisplay: false }, "gt-el"); };
  const s = document.createElement("script");
  s.id = "gt-script";
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export function LanguageSuggest() {
  const [target, setTarget] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const cookie = readCookie();
    if (cookie && !cookie.endsWith("/pt")) { setActive(true); loadTranslator(); return; }
    const code = navigator.language.slice(0, 2).toLowerCase();
    if (code === "pt" || localStorage.getItem(KEY)) return;
    setTarget(code);
  }, []);

  if (active) {
    return (
      <>
        <div id="gt-el" hidden />
        <button type="button" translate="no" onClick={() => { setCookie(null); location.reload(); }}
          className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground shadow-sm">
          <Languages className="h-3.5 w-3.5" /> Original (Português)
        </button>
      </>
    );
  }
  if (!target) return null;

  const c = COPY[target] ?? COPY["en"]!;
  let name = target;
  try { name = new Intl.DisplayNames([target], { type: "language" }).of(target) ?? target; } catch { /* ignore */ }
  const dismiss = () => { localStorage.setItem(KEY, "1"); setTarget(null); };
  const accept = () => { setCookie(`/pt/${target}`); setTarget(null); setActive(true); loadTranslator(); };

  return (
    <div translate="no" role="dialog" aria-label="Translate"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-3xl border border-border bg-card p-4 font-sans text-card-foreground shadow-lg animate-fade-up">
      <div className="flex items-start gap-3">
        <Languages className="mt-0.5 h-5 w-5 shrink-0" />
        <p className="flex-1 text-sm">{c.q.replace("{l}", name)}</p>
        <button type="button" aria-label={c.no} onClick={dismiss} className="text-muted-foreground"><X className="h-4 w-4" /></button>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" onClick={dismiss} className="rounded-full px-4 py-2 text-sm text-muted-foreground">{c.no}</button>
        <button type="button" onClick={accept} className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">{c.yes}</button>
      </div>
    </div>
  );
}
