import {
  retrieveBoolean,
  retrieveGroups,
  retrieveInt,
  retrieveString,
} from "../../field.svelte";
import type { KnowledgeKeys } from "../../utils";
import Group, { type GroupConstructor } from "./group.svelte";
import Skill from "./skill.svelte";

const DEFAULT_GROUP_ID = 2;
const DEFAULT_SKILL_ID = 1;

const DEFAULT_GROUPS: GroupConstructor[] = [
  {
    id: 1,
    title: "Informatique",
    skills: [
      { id: 1, value: "Progammation avec Python, Java et C#" },
      { id: 2, value: "Lire et créer des bases de données SQL" },
    ],
    currentSkillId: 3,
  },
];

export default class Knowledge {
  isVisible: boolean = $state(false);
  title: string = $state("");

  currentGroupId: number = $state(0);
  groups: Group[] = $state([]);

  keys: KnowledgeKeys = $state({
    isVisible: "",
    title: "",
    groups: "",
    currentGroupId: "",
  });

  load(keys: KnowledgeKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");

    this.title = retrieveString(keys.title, "Compétences");

    this.currentGroupId = retrieveInt(keys.currentGroupId, DEFAULT_GROUP_ID);
    this.groups = retrieveGroups(keys.groups, DEFAULT_GROUPS);

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  saveTitleToStorage() {
    localStorage.setItem(this.keys.title, this.title);
  }

  addGroup() {
    this.groups.push(
      new Group({
        id: this.currentGroupId,
        title: "Titre",
        skills: [],
        currentSkillId: DEFAULT_SKILL_ID,
      }),
    );

    this.currentGroupId++;

    localStorage.setItem(
      this.keys.currentGroupId,
      this.currentGroupId.toString(),
    );

    this.saveGroupsToStorage();
  }

  removeGroup(groupId: number) {
    const index = this.groups.findIndex((group) => group.id === groupId);
    if (index === -1) return;

    this.groups.splice(index, 1);

    this.saveGroupsToStorage();
  }

  addSkill(groupId: number) {
    const group = this.groups.find((group) => group.id === groupId);
    if (group === undefined) return;

    group.skills.push(
      new Skill({ id: group.currentSkillId++, value: "Compétence" }),
    );

    this.saveGroupsToStorage();
  }

  removeSkill(groupId: number, skillId: number) {
    const group = this.groups.find((group) => group.id === groupId);
    if (group === undefined) return;

    const index = group.skills.findIndex((skill) => skill.id === skillId);
    if (index === -1) return;

    group.skills.splice(index, 1);

    this.saveGroupsToStorage();
  }

  saveGroupsToStorage() {
    localStorage.setItem(this.keys.groups, JSON.stringify(this.groups));
  }
}
