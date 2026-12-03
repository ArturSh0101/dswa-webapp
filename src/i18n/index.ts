import type {Locale} from "./config";
import en from "./dictionaries/en";
import hy from "./dictionaries/hy";
import ru from "./dictionaries/ru";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {en, hy, ru};

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang] || en;

export {fill} from "./fill";
