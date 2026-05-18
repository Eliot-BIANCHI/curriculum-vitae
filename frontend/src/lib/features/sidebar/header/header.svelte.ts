import Field, {
  DEFAULT_FIELD,
  DEFAULT_PROFILE_PICTURE,
  ProfilePicture,
  retrieveBoolean,
  retrieveField,
  retrieveProfilePicture,
  type FieldConstructor,
  type ProfilePictureConstructor,
} from "../../field.svelte";
import type { HeaderKeys } from "../../utils";

const DEFAULT_FULL_NAME: FieldConstructor = {
  value: "Jeanne DUPOND",
  active: true,
};

const DEFAULT_AGE: FieldConstructor = {
  value: "22 ans",
  active: false,
};

export default class Header {
  isVisible: boolean = $state(false);

  profilePicture: ProfilePicture = $state(DEFAULT_PROFILE_PICTURE);
  fullName: Field = $state(DEFAULT_FIELD);
  age: Field = $state(DEFAULT_FIELD);

  keys: HeaderKeys = $state({
    isVisible: "",
    profilePicture: "",
    fullName: "",
    age: "",
  });

  load(keys: HeaderKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");

    this.profilePicture = retrieveProfilePicture(keys.profilePicture, {
      radius: DEFAULT_PROFILE_PICTURE.radius,
      active: DEFAULT_PROFILE_PICTURE.active,
    });

    this.fullName = retrieveField(keys.fullName, DEFAULT_FULL_NAME);

    this.age = retrieveField(keys.age, DEFAULT_AGE);

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  updateProfilePicture() {
    localStorage.setItem(
      this.keys.profilePicture,
      JSON.stringify(this.profilePicture),
    );
  }

  updateFullName() {
    localStorage.setItem(this.keys.fullName, JSON.stringify(this.fullName));
  }

  updateAge() {
    localStorage.setItem(this.keys.age, JSON.stringify(this.age));
  }
}
