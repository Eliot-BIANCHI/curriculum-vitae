import LOCAL_STORAGE from "../../../storage-keys/local.json";
import Field from "../../field.svelte";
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

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.CONTENT.CAREER.IS_VISIBLE) || "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.CONTENT.CAREER.TITLE) || "EXPÉRIENCES";

const currentExperienceIdStorage = localStorage.getItem(
  LOCAL_STORAGE.CONTENT.CAREER.CURRENT_EXPERIENCE_ID,
);

const currentExperienceId = currentExperienceIdStorage
  ? parseInt(currentExperienceIdStorage)
  : DEFAULT_EXPERIENCE_ID;

const experiencesStorage = localStorage.getItem(
  LOCAL_STORAGE.CONTENT.CAREER.EXPERIENCES,
);

const experiences = experiencesStorage
  ? (JSON.parse(experiencesStorage) as ExperienceConstructor[])
  : DEFAULT_EXPERIENCES;

const arePeriodsAboveExperiencesStorage =
  localStorage.getItem(
    LOCAL_STORAGE.CONTENT.CAREER.ARE_PERIODS_ABOVE_EXPERIENCES,
  ) || "false";

const arePeriodsAboveExperiences = arePeriodsAboveExperiencesStorage === "true";

export default class Career {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  currentExperienceId: number = $state(currentExperienceId);
  experiences: Experience[] = $state(
    experiences.map((experience) => new Experience(experience)),
  );

  arePeriodsAboveExperiences: boolean = $state(arePeriodsAboveExperiences);

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.CAREER.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  saveTitleToStorage() {
    localStorage.setItem(LOCAL_STORAGE.CONTENT.CAREER.TITLE, this.title);
  }

  updateArePeriodsAboveExperiences() {
    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.CAREER.ARE_PERIODS_ABOVE_EXPERIENCES,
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
      LOCAL_STORAGE.CONTENT.CAREER.CURRENT_EXPERIENCE_ID,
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
      LOCAL_STORAGE.CONTENT.CAREER.EXPERIENCES,
      JSON.stringify(this.experiences),
    );
  }
}
