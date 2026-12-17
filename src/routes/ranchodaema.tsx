import { createFileRoute } from "@tanstack/react-router";
import { RestaurantPage } from "@/components/site/RestaurantPage";
import { sites } from "@/data/sites";
import { RanchoMusic } from "@/components/site/RanchoMusic";

const site = sites["ranchodaema"]!;

export const Route = createFileRoute("/ranchodaema")({
  head: () => ({
    meta: [
      { title: `${site.name} — ${site.location}` },
      { name: "description", content: `${site.name}: Hotel fazenda Rancho da Ema em Cabaceiras, Paraíba — a Roliúde Nordestina.` },
      { property: "og:title", content: `${site.name} — ${site.location}` },
      { property: "og:description", content: `${site.name}: Hotel fazenda Rancho da Ema em Cabaceiras, Paraíba — a Roliúde Nordestina.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (<div className="theme-rancho"><RestaurantPage site={site} /><RanchoMusic /></div>),
});
