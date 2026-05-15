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

  setValue(value: string) {
    this.value = value;
  }

  setActive(active: boolean) {
    this.active = active;
  }

  toJSON() {
    return {
      value: this.value,
      active: this.active,
    };
  }
}
