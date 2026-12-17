import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import musica from "@/assets/rancho_musica.mp3.asset.json";

/** Volume da música do Rancho (0 a 1). 0.3 = suave. */
const VOLUME = 0.3;
const SEEN = "rancho-musica-vista";

/** Tela de boas-vindas (só na 1ª visita) + player flutuante. Só usado no Rancho da Ema. */
export function RanchoMusic() {
  const ref = useRef<HTMLAudioElement>(null);
  const [intro, setIntro] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const play = () => {
    const a = ref.current;
    if (!a) return;
    a.volume = VOLUME;
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  useEffect(() => {
    if (localStorage.getItem(SEEN)) play(); // visitas seguintes: tenta tocar direto
    else setIntro(true);
  }, []);

  const enter = () => { localStorage.setItem(SEEN, "1"); setIntro(false); play(); };

  return (
    <>
      <audio ref={ref} src={musica.url} loop preload="none" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      {intro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6 backdrop-blur animate-fade-up">
          <div className="max-w-sm text-center">
            <p className="text-2xl font-semibold leading-snug">Viva a experiência real do Rancho da Ema!</p>
            <p className="mt-3 text-sm text-muted-foreground">Esta página tem música ambiente em volume baixo. Você pode pausar quando quiser.</p>
            <button onClick={enter} className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Entrar com música</button>
            <button onClick={() => { localStorage.setItem(SEEN, "1"); setIntro(false); }} className="mt-3 block w-full text-xs text-muted-foreground underline">Entrar sem música</button>
          </div>
        </div>
      )}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full border border-border bg-card/95 p-1 shadow-lg backdrop-blur">
        <button aria-label={playing ? "Pausar música" : "Tocar música"} onClick={() => (playing ? ref.current?.pause() : play())} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button aria-label={muted ? "Ativar som" : "Silenciar"} onClick={() => { const a = ref.current; if (a) { a.muted = !muted; setMuted(!muted); } }} className="inline-flex h-9 w-9 items-center justify-center rounded-full">
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </>
  );
}
