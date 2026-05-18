import Field, {
  DEFAULT_FIELD,
  retrieveBoolean,
  retrieveField,
  retrieveString,
  type FieldConstructor,
} from "../../field.svelte";
import type { InformationKeys } from "../../utils";

const DEFAULT_EMAIL: FieldConstructor = {
  value: "jeannedupond@mail.com",
  active: true,
};

const DEFAULT_PHONE: FieldConstructor = {
  value: "+33 6 12 34 56 78",
  active: true,
};

const DEFAULT_CITY: FieldConstructor = {
  value: "Paris",
  active: true,
};

export default class Information {
  isVisible: boolean = $state(false);
  title: string = $state("");

  email: Field = $state(DEFAULT_FIELD);
  phone: Field = $state(DEFAULT_FIELD);
  city: Field = $state(DEFAULT_FIELD);

  keys: InformationKeys = $state({
    isVisible: "",
    title: "",
    email: "",
    phone: "",
    city: "",
  });

  load(keys: InformationKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");

    this.title = retrieveString(keys.title, "Informations");

    this.email = retrieveField(keys.email, DEFAULT_EMAIL);
    this.phone = retrieveField(keys.phone, DEFAULT_PHONE);
    this.city = retrieveField(keys.city, DEFAULT_CITY);

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  saveTitleToStorage() {
    localStorage.setItem(this.keys.title, this.title);
  }

  updateEmail() {
    localStorage.setItem(this.keys.email, JSON.stringify(this.email));
  }

  updatePhone() {
    localStorage.setItem(this.keys.phone, JSON.stringify(this.phone));
  }

  updateCity() {
    localStorage.setItem(this.keys.city, JSON.stringify(this.city));
  }
}
