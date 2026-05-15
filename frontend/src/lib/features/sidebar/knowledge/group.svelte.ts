import Skill, { type SkillConstructor } from "./skill.svelte";

export interface GroupConstructor {
  id: number;
  title: string;
  skills: SkillConstructor[];
  currentSkillId: number;
}

export default class Group {
  id: number = $state(-1);
  title: string = $state("");
  skills: Skill[] = $state([]);
  currentSkillId: number = $state(-1);

  constructor({ id, title, skills, currentSkillId }: GroupConstructor) {
    this.id = id;
    this.title = title;
    this.skills = skills.map((skill) => new Skill(skill));
    this.currentSkillId = currentSkillId;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      skills: this.skills,
      currentSkillId: this.currentSkillId,
    };
  }
}
