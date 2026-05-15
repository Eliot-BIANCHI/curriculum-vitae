import LOCAL_STORAGE from "../../../storage-keys/local.json";
import Language, { type LanguageConstructor } from "./language.svelte";

const DEFAULT_LANGUAGE_ID = 2;

const DEFAULT_LANGUAGES: LanguageConstructor[] = [
  {
    id: 1,
    value: "Anglais\nNiveau intermédiaire\nVocabulaire professionel et usuel",
  },
];

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.IS_VISIBLE) ||
  "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.TITLE) || "Langue";

const currentLanguageIdStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.CURRENT_LANGUAGE_ID,
);

const currentLanguageId = currentLanguageIdStorage
  ? parseInt(currentLanguageIdStorage)
  : DEFAULT_LANGUAGE_ID;

const languagesStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.LANGUAGES,
);

const languages = languagesStorage
  ? (JSON.parse(languagesStorage) as LanguageConstructor[])
  : DEFAULT_LANGUAGES;

export default class Languages {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  currentLanguageId: number = $state(currentLanguageId);
  items: Language[] = $state(
    languages.map((language) => new Language(language)),
  );

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  saveTitleToStorage() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.TITLE,
      this.title,
    );
  }

  addLanguages() {
    this.items.push(
      new Language({ id: this.currentLanguageId++, value: "Langue" }),
    );

    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.CURRENT_LANGUAGE_ID,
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
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LANGUAGES.LANGUAGES,
      JSON.stringify(this.items),
    );
  }
}
