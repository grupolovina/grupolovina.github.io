/** SVG de uma cor aplicado como máscara: herda a cor do texto (tema claro/escuro). */
export function Logo({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  const mask = `url("${src}") center / contain no-repeat`;
  return <span role="img" aria-label={label} className={`block bg-current ${className}`} style={{ mask, WebkitMask: mask }} />;
}
