import LOCAL_STORAGE from "../../../storage-keys/local.json";
import type { Field } from "../tools";

interface ProfilePicture {
  radius: number;
  active: boolean;
}

const PROFILE_PICTURE_DEFAULT_RADIUS = 10;

const DEFAULT_PROFILE_PICTURE: ProfilePicture = {
  radius: PROFILE_PICTURE_DEFAULT_RADIUS,
  active: true,
};

const DEFAULT_FULL_NAME: Field = {
  value: "Jeanne DUPOND",
  active: true,
};

const DEFAULT_AGE: Field = {
  value: "22 ans",
  active: false,
};

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.HEADER.IS_VISIBLE) || "true";

const isVisible = isVisibleStorage === "true";

const profilePictureStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.HEADER.PROFILE_PICTURE,
);

const profilePicture = profilePictureStorage
  ? (JSON.parse(profilePictureStorage) as ProfilePicture)
  : DEFAULT_PROFILE_PICTURE;

const fullNameStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.HEADER.FULL_NAME,
);

const fullName = fullNameStorage
  ? (JSON.parse(fullNameStorage) as Field)
  : DEFAULT_FULL_NAME;

const ageStorage = localStorage.getItem(LOCAL_STORAGE.SIDEBAR.HEADER.AGE);

const age = ageStorage ? (JSON.parse(ageStorage) as Field) : DEFAULT_AGE;

export default class Header {
  isVisible: boolean = $state(isVisible);

  profilePicture: ProfilePicture = $state(profilePicture);
  fullName: Field = $state(fullName);
  age: Field = $state(age);

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.HEADER.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  updateProfilePicture() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.HEADER.PROFILE_PICTURE,
      JSON.stringify(this.profilePicture),
    );
  }

  updateFullName() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.HEADER.FULL_NAME,
      JSON.stringify(this.fullName),
    );
  }

  updateAge() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.HEADER.AGE,
      JSON.stringify(this.age),
    );
  }
}
