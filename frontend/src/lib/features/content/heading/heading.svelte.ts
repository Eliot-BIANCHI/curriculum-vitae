import LOCAL_STORAGE from "../../../storage-keys/local.json";
import Field, { type FieldConstructor } from "../../field.svelte";

const DEFAULT_MAIN_HEADING = "Recherche un emploi en CDD";

const DEFAULT_SUB_HEADING: FieldConstructor = {
  value:
    "de minimum X mois à partir du _ , avec possibilité de poursuite en CDI.",
  active: true,
};

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.CONTENT.HEADING.IS_VISIBLE) || "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.CONTENT.HEADING.TITLE) ??
  DEFAULT_MAIN_HEADING;

const subTitleStorage = localStorage.getItem(
  LOCAL_STORAGE.CONTENT.HEADING.SUB_TITLE,
);

const subTitle = subTitleStorage
  ? (JSON.parse(subTitleStorage) as FieldConstructor)
  : DEFAULT_SUB_HEADING;

export default class Heading {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);
  subTitle: Field = $state(new Field(subTitle));

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.HEADING.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  updateTitle() {
    localStorage.setItem(LOCAL_STORAGE.CONTENT.HEADING.TITLE, this.title);
  }

  updateSubTitle() {
    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.HEADING.SUB_TITLE,
      JSON.stringify(this.subTitle),
    );
  }
}
