import Field, {
  retrieveBoolean,
  retrieveExperiences,
  retrieveInt,
  retrieveString,
} from "../../field.svelte";
import type { CareerKeys } from "../../utils";
import Title from "../context/title.svelte";
import Experience, { type ExperienceConstructor } from "./experience.svelte";

const DEFAULT_EXPERIENCE_ID = 2;

const DEFAULT_EXPERIENCES: ExperienceConstructor[] = [
  {
    id: 1,
    title: {
      value:
        "Migration de sites web d'un serveur Windows vers un serveur Linux",
      font: "lg",
      colored: true,
      bolded: true,
    },
    place: {
      value: "Stage - Entreprise - Lyon",
      active: true,
    },
    detail: {
      value: "Utilisation du protocole SSH.",
      active: true,
    },
    period: "2024",
    duration: "3 mois",
  },
];

export default class Career {
  isVisible: boolean = $state(false);
  title: string = $state("");

  currentExperienceId: number = $state(0);
  experiences: Experience[] = $state([]);

  arePeriodsAboveExperiences: boolean = $state(false);

  keys: CareerKeys = $state({
    isVisible: "",
    title: "",
    currentExperienceId: "",
    experiences: "",
    arePeriodsAboveExperiences: "",
  });

  load(keys: CareerKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");
    this.title = retrieveString(keys.title, "EXPÉRIENCES");

    this.currentExperienceId = retrieveInt(
      keys.currentExperienceId,
      DEFAULT_EXPERIENCE_ID,
    );

    this.experiences = retrieveExperiences(
      keys.experiences,
      DEFAULT_EXPERIENCES,
    );

    this.arePeriodsAboveExperiences = retrieveBoolean(
      keys.arePeriodsAboveExperiences,
      "false",
    );

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  updateTitle() {
    localStorage.setItem(this.keys.title, this.title);
  }

  updateArePeriodsAboveExperiences() {
    localStorage.setItem(
      this.keys.arePeriodsAboveExperiences,
      this.arePeriodsAboveExperiences.toString(),
    );
  }

  addExperience() {
    this.experiences.push(
      new Experience({
        id: this.currentExperienceId++,
        title: new Title({
          value: "Expérience",
          font: "md",
          colored: true,
          bolded: true,
        }),
        place: new Field({ value: "Lieu", active: true }),
        detail: new Field({ value: "Lorem ipsum", active: true }),
        period: "20XX",
        duration: "X mois",
      }),
    );

    localStorage.setItem(
      this.keys.currentExperienceId,
      this.currentExperienceId.toString(),
    );

    this.saveExperiencesToStorage();
  }

  removeExperience(experienceId: number) {
    const index = this.experiences.findIndex(
      (experience) => experience.id === experienceId,
    );
    if (index === -1) return;

    this.experiences.splice(index, 1);

    this.saveExperiencesToStorage();
  }

  saveExperiencesToStorage() {
    localStorage.setItem(
      this.keys.experiences,
      JSON.stringify(this.experiences),
    );
  }
}
