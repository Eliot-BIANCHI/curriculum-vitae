import type Skill from "./skill.svelte";

interface Constructor {
  id: number;
  title: string;
  skills: Skill[];
  currentSkillId: number;
}

export default class Group {
  id: number = $state(-1);
  title: string = $state("");
  skills: Skill[] = $state([]);
  currentSkillId: number = $state(-1);

  constructor({ id, title, skills, currentSkillId }: Constructor) {
    this.id = id;
    this.title = title;
    this.skills = skills;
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
