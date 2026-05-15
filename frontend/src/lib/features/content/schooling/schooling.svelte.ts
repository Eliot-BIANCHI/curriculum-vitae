import LOCAL_STORAGE from "../../../storage-keys/local.json";
import Field from "../../field.svelte";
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

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.CONTENT.SCHOOLING.IS_VISIBLE) || "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.CONTENT.SCHOOLING.TITLE) || "FORMATION";

const currentTrainingIdStorage = localStorage.getItem(
  LOCAL_STORAGE.CONTENT.SCHOOLING.CURRENT_TRAINING_ID,
);

const currentTrainingId = currentTrainingIdStorage
  ? parseInt(currentTrainingIdStorage)
  : DEFAULT_TRAINING_ID;

const trainingsStorage = localStorage.getItem(
  LOCAL_STORAGE.CONTENT.SCHOOLING.TRAININGS,
);

const trainings = trainingsStorage
  ? (JSON.parse(trainingsStorage) as TrainingConstructor[])
  : DEFAULT_TRAININGS;

const arePeriodsAboveTrainingsStorage =
  localStorage.getItem(
    LOCAL_STORAGE.CONTENT.SCHOOLING.ARE_PERIODS_ABOVE_TRAININGS,
  ) || "false";

const arePeriodsAboveTrainings = arePeriodsAboveTrainingsStorage === "true";

export default class Schooling {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  currentTrainingId: number = $state(currentTrainingId);
  trainings: Training[] = $state(
    trainings.map((training) => new Training(training)),
  );

  arePeriodsAboveTrainings: boolean = $state(arePeriodsAboveTrainings);

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.SCHOOLING.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  saveTitleToStorage() {
    localStorage.setItem(LOCAL_STORAGE.CONTENT.SCHOOLING.TITLE, this.title);
  }

  updateArePeriodsAboveTrainings() {
    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.SCHOOLING.ARE_PERIODS_ABOVE_TRAININGS,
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
      LOCAL_STORAGE.CONTENT.SCHOOLING.CURRENT_TRAINING_ID,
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
    localStorage.setItem(
      LOCAL_STORAGE.CONTENT.SCHOOLING.TRAININGS,
      JSON.stringify(this.trainings),
    );
  }
}
