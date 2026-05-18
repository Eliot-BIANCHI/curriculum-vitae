import {
  retrieveBoolean,
  retrieveInt,
  retrieveLanguages,
  retrieveString,
} from "../../field.svelte";
import type { LanguagesKeys } from "../../utils";
import Language, { type LanguageConstructor } from "./language.svelte";

const DEFAULT_LANGUAGE_ID = 2;

const DEFAULT_LANGUAGES: LanguageConstructor[] = [
  {
    id: 1,
    value: "Anglais\nNiveau intermédiaire\nVocabulaire professionel et usuel",
  },
];

export default class Languages {
  isVisible: boolean = $state(false);
  title: string = $state("");

  currentLanguageId: number = $state(0);
  items: Language[] = $state([]);

  keys: LanguagesKeys = $state({
    isVisible: "",
    title: "",
    currentLanguageId: "",
    items: "",
  });

  load(keys: LanguagesKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");

    this.title = retrieveString(keys.title, "Langue");

    this.currentLanguageId = retrieveInt(
      keys.currentLanguageId,
      DEFAULT_LANGUAGE_ID,
    );
    this.items = retrieveLanguages(keys.items, DEFAULT_LANGUAGES);

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  saveTitleToStorage() {
    localStorage.setItem(this.keys.title, this.title);
  }

  addLanguages() {
    this.items.push(
      new Language({ id: this.currentLanguageId++, value: "Langue" }),
    );

    localStorage.setItem(
      this.keys.currentLanguageId,
      this.currentLanguageId.toString(),
    );

    this.saveLanguagesToStorage();
  }

  removeLanguage(languageId: number) {
    const index = this.items.findIndex(
      (language) => language.id === languageId,
    );
    if (index === -1) return;

    this.items.splice(index, 1);

    this.saveLanguagesToStorage();
  }

  saveLanguagesToStorage() {
    localStorage.setItem(this.keys.items, JSON.stringify(this.items));
  }
}
