import { foods } from "./foods";
import { drinksFullano } from "./drinks-fullano";
import { restaurantMenus } from "./restaurant-menus";
import type { Lang, Section } from "./types";

export type MenuConfig = {
  /** couvert por pessoa em R$; ausente = casa sem couvert */
  couvert?: number;
  foods?: Section[];
  notice?: string;
  legislation?: string;
  drinks: Section[] | null;
  /** links do Google Drive por idioma */
  drive: Record<Lang, string>;
  wineDrive?: string;
  /** false = carta de vinhos própria ainda em preparo */
  wines: boolean;
};

const d = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
export const WINE_DRIVE = d("1uEqEOvbbOqjYqeF-I7FDKsOVSJAIgmKp");

export const menus: Record<string, MenuConfig> = {
  fullanopraia: {
    couvert: 15,
    foods,
    drinks: drinksFullano,
    notice: "NÃO ACEITAMOS TICKET REFEIÇÃO. NÃO ACEITAMOS CHEQUES. NÃO NOS RESPONSABILIZAMOS POR PERTENCES DEIXADOS NO BAR. SE BEBER, NÃO DIRIJA. SE DIRIGIR, NÃO BEBA. NÃO VENDEMOS BEBIDA ALCOÓLICA PARA MENORES DE 18 ANOS. SOMOS UMA EMPRESA QUE PREZA O MEIO AMBIENTE. SENDO ASSIM, RESPEITANDO O PERÍODO DE DEFESO DE ITENS COMO O CARANGUEJO, PODEREMOS TER A AUSÊNCIA DE CERTOS PRODUTOS EM DETERMINADOS MOMENTOS DO ANO.",
    legislation: "CONFORME AS LEIS ESTADUAIS Nº 9.904/2012 E Nº 13.652/2025, COM ALTERAÇÕES DA LEI Nº 14.304/2026.",
    drive: { pt: d("1kBpwxm-cRHu9dswNv-Xf0erTmQ4Mt2qH"), en: d("11O5nEPDoKkM5vkVrCh2lVg3mkZ714bqH"), es: d("1Eqy4R3zscbTLI6JqWuNrjARNuz5eVymJ"), fr: d("1TBLA5MUhBgGpJWFPvxBYy0b4Ge7K-YOz") },
    wineDrive: d("1-e7kS3NyE00tgbnrTKdR61sjlettO4Xu"),
    wines: true,
  },
  golfinhobar: {
    ...restaurantMenus["golfinhobar"],
    drinks: restaurantMenus["golfinhobar"]?.drinks ?? [],
    drive: { pt: d("14rZ_f6Zkhog-3Xonbf9yN-MA4YwqgueH"), en: d("1gdk6vy38X5ePJjv2uYBCUkm6tEp3lLxt"), es: d("12AiDjQIEomneqJfD8OKLKN4mASRb09QD"), fr: d("1nSUT-2FFaqkPy_z0MTZsqhs6H2PgNXHV") },
    wineDrive: d("1CUC98jnR8dk3HJ4GW_3VjNnWMBQkqeJM"),
    wines: true,
  },
  lovinaseixas: {
    couvert: 10,
    ...restaurantMenus["lovinaseixas"],
    drinks: restaurantMenus["lovinaseixas"]?.drinks ?? [],
    drive: { pt: d("1iWv3JSPsIuJnox3agws5hIKyKDz6hJa5"), en: d("1WHtG-l03nuQ2gzK0MKxH9pat982Pu2qr"), es: d("1fdva-PnIteQpcGfhON58X9USTD7RArny"), fr: d("1Betsxx8kfV1G7thlUycr09DiGmrWKzjA") },
    wineDrive: d("1zmAPpMdOfpUcVbQD6mmdpQXA2R9TincF"),
    wines: true,
  },
  lovinapontadecampina: {
    couvert: 15,
    ...restaurantMenus["lovinapontadecampina"],
    drinks: restaurantMenus["lovinapontadecampina"]?.drinks ?? [],
    drive: { pt: d("1uN3_9s1xx-kmntM_VSLqb5dZSe5cXe1-"), en: d("1uBvmrnLsoEsPbS6CLvdIHdjjZL4uReSm"), es: d("13rln7nsVOrcygVlZH16NZTuQvMnzfznA"), fr: d("1IGBzz_OP6Arg-612pGrjzfsZFF8j0F_a") },
    wineDrive: d("1MwSuZqlDu-yQWJsJQODg9aXxFH6vmOg8"),
    wines: true,
  },
};

export { foods };
