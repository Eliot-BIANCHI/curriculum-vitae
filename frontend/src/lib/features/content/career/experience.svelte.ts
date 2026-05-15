import Field, { type FieldConstructor } from "../../field.svelte";
import Title, { type TitleConstructor } from "../context/title.svelte";

export interface ExperienceConstructor {
  id: number;
  title: TitleConstructor;
  place: FieldConstructor;
  detail: FieldConstructor;
  period: string;
  duration: string;
}

export default class Experience {
  id: number = $state(-1);
  title: Title = $state(
    new Title({
      value: "",
      font: "md",
      colored: true,
      bolded: true,
    }),
  );
  place: Field = $state(new Field({ value: "", active: true }));
  detail: Field = $state(new Field({ value: "", active: true }));
  period: string = $state("");
  duration: string = $state("");

  constructor({
    id,
    title,
    place,
    detail,
    period,
    duration,
  }: ExperienceConstructor) {
    this.id = id;
    this.title = new Title(title);
    this.place = new Field(place);
    this.detail = new Field(detail);
    this.period = period;
    this.duration = duration;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      place: this.place,
      detail: this.detail,
      period: this.period,
      duration: this.duration,
    };
  }
}
