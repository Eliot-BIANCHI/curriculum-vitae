export interface SkillConstructor {
  id: number;
  value: string;
}

export default class Skill {
  id: number = $state(-1);
  value: string = $state("");

  constructor({ id, value }: SkillConstructor) {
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
