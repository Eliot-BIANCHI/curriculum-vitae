import Field, {
  retrieveBoolean,
  retrieveInt,
  retrieveString,
  retrieveTrainings,
} from "../../field.svelte";
import type { SchoolingKeys } from "../../utils";
import Title from "../context/title.svelte";
import Training, { type TrainingConstructor } from "./training.svelte";

const DEFAULT_TRAINING_ID = 2;

const DEFAULT_TRAININGS: TrainingConstructor[] = [
  {
    id: 1,
    title: {
      value: "Licence Développement Web",
      font: "xl",
      colored: true,
      bolded: true,
    },
    place: { value: "Grenoble", active: true },
    detail: {
      value:
        "Formation full-stack : algorithmie, gestion de bases de données, conception et tests d’applications web.",
      active: true,
    },
    period: "2021/24",
  },
];

export default class Schooling {
  isVisible: boolean = $state(false);
  title: string = $state("");

  currentTrainingId: number = $state(0);
  trainings: Training[] = $state([]);

  arePeriodsAboveTrainings: boolean = $state(false);

  keys: SchoolingKeys = $state({
    isVisible: "",
    title: "",
    currentTrainingId: "",
    trainings: "",
    arePeriodsAboveTrainings: "",
  });

  load(keys: SchoolingKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");
    this.title = retrieveString(keys.title, "FORMATION");

    this.currentTrainingId = retrieveInt(
      keys.currentTrainingId,
      DEFAULT_TRAINING_ID,
    );

    this.trainings = retrieveTrainings(keys.trainings, DEFAULT_TRAININGS);

    this.arePeriodsAboveTrainings = retrieveBoolean(
      keys.arePeriodsAboveTrainings,
      "false",
    );

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  saveTitleToStorage() {
    localStorage.setItem(this.keys.title, this.title);
  }

  updateArePeriodsAboveTrainings() {
    localStorage.setItem(
      this.keys.arePeriodsAboveTrainings,
      this.arePeriodsAboveTrainings.toString(),
    );
  }

  addTraining() {
    this.trainings.push(
      new Training({
        id: this.currentTrainingId++,
        title: new Title({
          value: "Formation",
          font: "md",
          colored: true,
          bolded: true,
        }),
        place: new Field({ value: "Lieu", active: true }),
        detail: new Field({ value: "Lorem ipsum", active: true }),
        period: "20XX/XX",
      }),
    );

    localStorage.setItem(
      this.keys.currentTrainingId,
      this.currentTrainingId.toString(),
    );

    this.saveTrainingsToStorage();
  }

  removeTraining(trainingId: number) {
    const index = this.trainings.findIndex(
      (training) => training.id === trainingId,
    );
    if (index === -1) return;

    this.trainings.splice(index, 1);

    this.saveTrainingsToStorage();
  }

  saveTrainingsToStorage() {
    localStorage.setItem(this.keys.trainings, JSON.stringify(this.trainings));
  }
}
