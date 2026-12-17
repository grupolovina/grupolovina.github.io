import { Flag } from "./Flag";

const countries: Record<string, string> = {
  "🇧🇷": "BR", "🇫🇷": "FR", "🇪🇸": "ES", "🇵🇹": "PT", "🇮🇹": "IT",
  "🇨🇱": "CL", "🇦🇷": "AR", "🇬🇧": "GB", "🇺🇸": "US",
};

/** Accept stored country emojis as data, but always draw the flag as SVG. */
export function CountryFlag({ country }: { country: string }) {
  const code = countries[country] ?? country.toUpperCase();
  const className = "h-4 w-6 shrink-0 rounded-sm";
  if (code === "BR") return <Flag lang="pt" className={className} />;
  if (code === "FR") return <Flag lang="fr" className={className} />;
  if (code === "ES") return <Flag lang="es" className={className} />;
  if (code === "GB") return <Flag lang="en" className={className} />;
  if (code === "IT") return <svg viewBox="0 0 30 20" className={className} aria-hidden><path fill="#009246" d="M0 0h10v20H0z" /><path fill="#fff" d="M10 0h10v20H10z" /><path fill="#ce2b37" d="M20 0h10v20H20z" /></svg>;
  if (code === "PT") return <svg viewBox="0 0 30 20" className={className} aria-hidden><path fill="#006600" d="M0 0h12v20H0z" /><path fill="#ff0000" d="M12 0h18v20H12z" /><circle cx="12" cy="10" r="4.5" fill="#ffcc00" /><path d="M9.5 7h5v4a2.5 2.5 0 0 1-5 0z" fill="#fff" stroke="#d00000" strokeWidth="1" /><path d="M11 8h2v3h-2z" fill="#003399" /></svg>;
  if (code === "CL") return <svg viewBox="0 0 30 20" className={className} aria-hidden><path fill="#fff" d="M0 0h30v10H0z" /><path fill="#d52b1e" d="M0 10h30v10H0z" /><path fill="#0039a6" d="M0 0h10v10H0z" /><path fill="#fff" d="m5 1.8.8 2.4h2.5L6.3 5.7l.8 2.5L5 6.7 2.9 8.2l.8-2.5-2-1.5h2.5z" /></svg>;
  if (code === "AR") return <svg viewBox="0 0 30 20" className={className} aria-hidden><path fill="#74acdf" d="M0 0h30v20H0z" /><path fill="#fff" d="M0 6.67h30v6.66H0z" /><circle cx="15" cy="10" r="2" fill="#f6b40e" /></svg>;
  if (code === "US") return <svg viewBox="0 0 30 20" className={className} aria-hidden><path fill="#fff" d="M0 0h30v20H0z" />{Array.from({length:7},(_,i)=><path key={i} fill="#b22234" d={`M0 ${i*3.077}h30v1.54H0z`} />)}<path fill="#3c3b6e" d="M0 0h12v10.77H0z" />{Array.from({length:15},(_,i)=><circle key={i} cx={1.5+(i%5)*2.25} cy={2+Math.floor(i/5)*3} r=".55" fill="#fff" />)}</svg>;
  return null;
}
