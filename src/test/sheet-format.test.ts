import { describe, expect, it } from "vitest";
import { foods } from "@/data/menu/foods";
import { drinksFullano } from "@/data/menu/drinks-fullano";
import { wines } from "@/data/menu/wines";
import { rowsToSections, rowsToWines, sectionsToRows, winesToRows } from "@/lib/sheet-format";

const viaSheet = (rows: (string | number)[][]) => rows.map((r) => r.map(String));

describe("planilha", () => {
  it("comidas voltam iguais da planilha", () => expect(rowsToSections(viaSheet(sectionsToRows(foods)), foods)).toEqual(foods));
  it("bebidas voltam iguais (bases, dose/garrafa)", () => expect(rowsToSections(viaSheet(sectionsToRows(drinksFullano)), drinksFullano)).toEqual(drinksFullano));
  it("vinhos voltam iguais", () => expect(rowsToWines(viaSheet(winesToRows(wines)))).toEqual(wines));
  it("preço com vírgula", () => expect(rowsToSections([[], ["X", "Chopp", "", "", "9,90"]], [])[0]?.items[0]?.p).toBe(9.9));
});
