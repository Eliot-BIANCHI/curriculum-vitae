export interface LanguageConstructor {
  id: number;
  value: string;
}

export default class Language {
  id: number = $state(-1);
  value: string = $state("");

  constructor({ id, value }: LanguageConstructor) {
    this.id = id;
    this.value = value;
  }

  toJSON() {
    return {
      id: this.id,
      value: this.value,
    };
  }
}
