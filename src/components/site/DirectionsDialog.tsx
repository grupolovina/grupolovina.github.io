import { ArrowUpRight, Map, MapPinned, Navigation } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Directions } from "@/data/sites";

export function DirectionsDialog({ siteName, directions, open, onOpenChange }: {
  siteName: string;
  directions: Directions;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const options = [
    { label: "Google Maps", href: directions.google, Icon: Map },
    { label: "Waze", href: directions.waze, Icon: Navigation },
    { label: "Apple Maps", href: directions.apple, Icon: MapPinned },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl font-sans">
        <DialogTitle className="text-center text-lg font-semibold">Como chegar</DialogTitle>
        <DialogDescription className="text-center">Escolha o aplicativo para abrir a rota até {siteName}.</DialogDescription>
        <ul className="mt-2 flex flex-col gap-2.5">
          {options.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={`Abrir rota no ${label}`} className="link-pill">
                <span className="flex items-center gap-3"><Icon className="h-4 w-4" />{label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
