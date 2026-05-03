import LOCAL_STORAGE from "../../../storage-keys/local.json";
import Group from "./group.svelte";
import Skill from "./skill.svelte";

const DEFAULT_GROUP_ID = 2;
const DEFAULT_SKILL_ID = 1;

const DEFAULT_SKILLS: Group[] = [
  new Group({
    id: 1,
    title: "Informatique",
    skills: [
      new Skill({ id: 1, value: "Progammation avec Python, Java et C#" }),
      new Skill({ id: 2, value: "Lire et créer des bases de données SQL" }),
    ],
    currentSkillId: 3,
  }),
];

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.IS_VISIBLE) || "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.TITLE) ||
  "Compétences";

const currentGroupIdStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.CURRENT_GROUP_ID,
);

const currentGroupId = currentGroupIdStorage
  ? parseInt(currentGroupIdStorage)
  : DEFAULT_GROUP_ID;

const groupsStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.GROUPS,
);

const groups = groupsStorage
  ? (JSON.parse(groupsStorage) as Group[])
  : DEFAULT_SKILLS;

export default class Skills {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  groups: Group[] = $state(
    groups.map(
      ({ id, title, skills, currentSkillId }) =>
        new Group({
          id,
          title,
          skills: skills.map(({ id, value }) => new Skill({ id, value })),
          currentSkillId,
        }),
    ),
  );
  currentGroupId: number = $state(currentGroupId);

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  saveTitleToStorage() {
    localStorage.setItem(LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.TITLE, this.title);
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
      LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.CURRENT_GROUP_ID,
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
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.SKILLS.GROUPS,
      JSON.stringify(this.groups),
    );
  }
}
