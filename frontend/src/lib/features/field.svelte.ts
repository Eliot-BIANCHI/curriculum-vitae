import Experience, {
  type ExperienceConstructor,
} from "./content/career/experience.svelte";

import Training, {
  type TrainingConstructor,
} from "./content/schooling/training.svelte";

import Group, { type GroupConstructor } from "./sidebar/knowledge/group.svelte";

import Language, {
  type LanguageConstructor,
} from "./sidebar/languages/language.svelte";

export interface FieldConstructor {
  value: string;
  active: boolean;
}

export default class Field {
  value: string = $state("");
  active: boolean = $state(false);

  constructor({ value, active }: FieldConstructor) {
    this.value = value;
    this.active = active;
  }

  toJSON() {
    return {
      value: this.value,
      active: this.active,
    };
  }
}

export const DEFAULT_FIELD: Field = new Field({ value: "", active: true });

type DefaultBoolean = "true" | "false";

export interface ProfilePictureConstructor {
  radius: number;
  active: boolean;
}

export class ProfilePicture {
  radius: number = $state(0);
  active: boolean = $state(false);

  constructor({ radius, active }: ProfilePictureConstructor) {
    this.radius = radius;
    this.active = active;
  }

  toJSON() {
    return {
      radius: this.radius,
      active: this.active,
    };
  }
}

const PROFILE_PICTURE_DEFAULT_RADIUS = 10;

export const DEFAULT_PROFILE_PICTURE: ProfilePicture = new ProfilePicture({
  radius: PROFILE_PICTURE_DEFAULT_RADIUS,
  active: true,
});

export function retrieveField(
  fieldName: string,
  defaultValue: FieldConstructor,
): Field {
  const item = localStorage.getItem(fieldName);

  const field =
    item !== null ? (JSON.parse(item) as FieldConstructor) : defaultValue;

  return new Field(field);
}

export function retrieveBoolean(
  fieldName: string,
  defaultValue: DefaultBoolean,
): boolean {
  const item =
    (localStorage.getItem(fieldName) as DefaultBoolean | null) || defaultValue;

  return item === "true";
}

export function retrieveString(
  fieldName: string,
  defaultValue: string,
): string {
  return localStorage.getItem(fieldName) || defaultValue;
}

export function retrieveInt(fieldName: string, defaultValue: number): number {
  const item = localStorage.getItem(fieldName);

  return item !== null ? parseInt(item) : defaultValue;
}

export function retrieveProfilePicture(
  fieldName: string,
  defaultValue: ProfilePictureConstructor,
): ProfilePicture {
  const item = localStorage.getItem(fieldName);

  const profilePicture =
    item !== null
      ? (JSON.parse(item) as ProfilePictureConstructor)
      : defaultValue;

  return new ProfilePicture(profilePicture);
}

export function retrieveLanguages(
  fieldName: string,
  defaultValue: LanguageConstructor[],
): Language[] {
  const languagesStorage = localStorage.getItem(fieldName);

  const languages =
    languagesStorage !== null
      ? (JSON.parse(languagesStorage) as LanguageConstructor[])
      : defaultValue;

  return languages.map((language) => new Language(language));
}

export function retrieveGroups(
  fieldName: string,
  defaultValue: GroupConstructor[],
): Group[] {
  const groupsStorage = localStorage.getItem(fieldName);

  const groups =
    groupsStorage !== null
      ? (JSON.parse(groupsStorage) as GroupConstructor[])
      : defaultValue;

  return groups.map((group) => new Group(group));
}

export function retrieveTrainings(
  fieldName: string,
  defaultValue: TrainingConstructor[],
): Training[] {
  const trainingsStorage = localStorage.getItem(fieldName);

  const trainings =
    trainingsStorage !== null
      ? (JSON.parse(trainingsStorage) as TrainingConstructor[])
      : defaultValue;

  return trainings.map((training) => new Training(training));
}

export function retrieveExperiences(
  fieldName: string,
  defaultValue: ExperienceConstructor[],
): Experience[] {
  const experiencesStorage = localStorage.getItem(fieldName);

  const experiences =
    experiencesStorage !== null
      ? (JSON.parse(experiencesStorage) as ExperienceConstructor[])
      : defaultValue;

  return experiences.map((experience) => new Experience(experience));
}
