import { createFileRoute } from "@tanstack/react-router";
import { RestaurantPage } from "@/components/site/RestaurantPage";
import { sites } from "@/data/sites";

const site = sites["lovinapontadecampina"]!;

export const Route = createFileRoute("/lovinapontadecampina")({
  head: () => ({
    meta: [
      { title: `${site.name} — ${site.location}` },
      { name: "description", content: `${site.name}: Links oficiais: cardápios, como chegar, reservas e eventos.` },
      { property: "og:title", content: `${site.name} — ${site.location}` },
      { property: "og:description", content: `${site.name}: Links oficiais: cardápios, como chegar, reservas e eventos.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <RestaurantPage site={site} />,
});
