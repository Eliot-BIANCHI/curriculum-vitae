export type Font = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";

export interface TitleConstructor {
  value: string;
  font: Font;
  colored: boolean;
  bolded: boolean;
}

export default class Title {
  value: string = $state("");
  font: Font = $state("md");
  colored: boolean = $state(false);
  bolded: boolean = $state(false);

  constructor({ value, font, colored, bolded }: TitleConstructor) {
    this.value = value;
    this.font = font;
    this.colored = colored;
    this.bolded = bolded;
  }

  setFont(font: Font) {
    this.font = font;
  }

  setColored(isColored: boolean) {
    this.colored = isColored;
  }

  setBolded(isBolded: boolean) {
    this.bolded = isBolded;
  }

  toJSON() {
    return {
      value: this.value,
      font: this.font,
      colored: this.colored,
      bolded: this.bolded,
    };
  }
}
