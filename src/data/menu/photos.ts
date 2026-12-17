import placeholder from "@/assets/dishes/em-breve.webp.asset.json";

/** One safe placeholder until real dish photos are supplied. */
export function dishPhoto(_name: string, _section: string): string {
  return placeholder.url;
}
