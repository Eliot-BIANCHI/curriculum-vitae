import Field, {
  DEFAULT_FIELD,
  retrieveBoolean,
  retrieveField,
  retrieveString,
  type FieldConstructor,
} from "../../field.svelte";
import type { HeadingKeys } from "../../utils";

const DEFAULT_MAIN_HEADING = "Recherche un emploi en CDD";

const DEFAULT_SUB_HEADING: FieldConstructor = {
  value:
    "de minimum X mois à partir du _ , avec possibilité de poursuite en CDI.",
  active: true,
};

export default class Heading {
  isVisible: boolean = $state(false);

  title: string = $state("");
  subTitle: Field = $state(DEFAULT_FIELD);

  keys: HeadingKeys = $state({
    isVisible: "",
    title: "",
    subTitle: "",
  });

  load(keys: HeadingKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");
    this.title = retrieveString(keys.title, DEFAULT_MAIN_HEADING);

    this.subTitle = retrieveField(keys.subTitle, DEFAULT_SUB_HEADING);

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  updateTitle() {
    localStorage.setItem(this.keys.title, this.title);
  }

  updateSubTitle() {
    localStorage.setItem(this.keys.subTitle, JSON.stringify(this.subTitle));
  }
}
