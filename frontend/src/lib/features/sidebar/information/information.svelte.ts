import LOCAL_STORAGE from "../../../storage-keys/local.json";
import type { Field } from "../tools";

const DEFAULT_EMAIL: Field = {
  value: "jeannedupond@mail.com",
  active: true,
};

const DEFAULT_PHONE: Field = {
  value: "+33 6 12 34 56 78",
  active: true,
};

const DEFAULT_CITY: Field = {
  value: "Paris",
  active: true,
};

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.IS_VISIBLE) ||
  "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.TITLE) ||
  "Informations";

const emailStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.EMAIL,
);

const email = emailStorage
  ? (JSON.parse(emailStorage) as Field)
  : DEFAULT_EMAIL;

const phoneStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.PHONE,
);

const phone = phoneStorage
  ? (JSON.parse(phoneStorage) as Field)
  : DEFAULT_PHONE;

const cityStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.CITY,
);

const city = cityStorage ? (JSON.parse(cityStorage) as Field) : DEFAULT_CITY;

export default class Information {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  email: Field = $state(email);
  phone: Field = $state(phone);
  city: Field = $state(city);

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  saveTitleToStorage() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.TITLE,
      this.title,
    );
  }

  updateEmail() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.EMAIL,
      JSON.stringify(this.email),
    );
  }

  updatePhone() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.PHONE,
      JSON.stringify(this.phone),
    );
  }

  updateCity() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.INFORMATION.CITY,
      JSON.stringify(this.city),
    );
  }
}
