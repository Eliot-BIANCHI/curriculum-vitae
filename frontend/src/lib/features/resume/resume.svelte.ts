import Heading from "../content/heading/heading.svelte";
import Schooling from "../content/schooling/schooling.svelte";
import Career from "../content/career/career.svelte";

import Header from "../sidebar/header/header.svelte";
import Information from "../sidebar/information/information.svelte";
import Knowledge from "../sidebar/knowledge/knowledge.svelte";
import Languages from "../sidebar/languages/languages.svelte";
import Licenses from "../sidebar/licenses/licenses.svelte";

import Theme from "./board/theme/theme.svelte";
import Color from "./board/color/color.svelte";
import SidebarWidth from "./board/sidebar-width/sidebarWidth.svelte";

import type { AllResumesKeys, Keys } from "../utils";
import { retrieveBoolean, retrieveInt } from "../field.svelte";

const ALL_RESUMES_KEYS: AllResumesKeys = {
  id: "resume:id",
  darkTheme: "resume:dark-theme",
  showSettings: "resume:show-settings",
};

function getStorageKeys(resumeId: number): Keys {
  return {
    resume: {
      sidebarWidth: `resume-${resumeId}:sidebar-width`,
      color: `resume-${resumeId}:color`,
    },
    sidebar: {
      header: {
        isVisible: `header-${resumeId}:is-visible`,
        profilePicture: `header-${resumeId}:profile-picture`,
        fullName: `header-${resumeId}:full-name`,
        age: `header-${resumeId}:age`,
      },
      information: {
        isVisible: `information-${resumeId}:is-visible`,
        title: `information-${resumeId}:title`,
        email: `information-${resumeId}:email`,
        phone: `information-${resumeId}:phone`,
        city: `information-${resumeId}:city`,
      },
      knowledge: {
        isVisible: `knowledge-${resumeId}:is-visible`,
        title: `knowledge-${resumeId}:title`,
        currentGroupId: `knowledge-${resumeId}:current-group-id`,
        groups: `knowledge-${resumeId}:groups`,
      },
      languages: {
        isVisible: `languages-${resumeId}:is-visible`,
        title: `languages-${resumeId}:title`,
        currentLanguageId: `languages-${resumeId}:current-language-id`,
        items: `languages-${resumeId}:items`,
      },
      licenses: {
        isVisible: `licenses-${resumeId}:is-visible`,
        title: `licenses-${resumeId}:title`,
        moped: `licenses-${resumeId}:moped`,
        car: `licenses-${resumeId}:car`,
        motorcycle: `licenses-${resumeId}:motorcycle`,
        heavyTruck: `licenses-${resumeId}:heavy-truck`,
        passengerTransport: `licenses-${resumeId}:passenger-transport`,
        trailer: `licenses-${resumeId}:trailer`,
      },
    },
    content: {
      heading: {
        isVisible: `heading-${resumeId}:is-visible`,
        title: `heading-${resumeId}:title`,
        subTitle: `heading-${resumeId}:sub-title`,
      },
      schooling: {
        isVisible: `schooling-${resumeId}:is-visible`,
        title: `schooling-${resumeId}:title`,
        currentTrainingId: `schooling-${resumeId}:current-training-id`,
        trainings: `schooling-${resumeId}:trainings`,
        arePeriodsAboveTrainings: `schooling-${resumeId}:are-periods-above-trainings`,
      },
      career: {
        isVisible: `career-${resumeId}:is-visible`,
        title: `career-${resumeId}:title`,
        currentExperienceId: `career-${resumeId}:current-experience-id`,
        experiences: `career-${resumeId}:experiences`,
        arePeriodsAboveExperiences: `career-${resumeId}:are-periods-above-experiences`,
      },
    },
  };
}

export type ResumeId = 1 | 2 | 3;

const DEFAULT_RESUME_ID = 1;

export default class Resume {
  id: ResumeId = $state(
    retrieveInt(ALL_RESUMES_KEYS.id, DEFAULT_RESUME_ID) as ResumeId,
  );
  keys: Keys = $derived(getStorageKeys(this.id));

  showSettings: boolean = $state(
    retrieveBoolean(ALL_RESUMES_KEYS.showSettings, "false"),
  );

  header: Header = $state(new Header());
  information: Information = $state(new Information());
  knowledge: Knowledge = $state(new Knowledge());
  languages: Languages = $state(new Languages());
  licenses: Licenses = $state(new Licenses());

  heading: Heading = $state(new Heading());
  schooling: Schooling = $state(new Schooling());
  career: Career = $state(new Career());

  theme: Theme = new Theme();
  color: Color = new Color();
  sidebarWidth: SidebarWidth = new SidebarWidth();

  setId(resumeId: ResumeId) {
    this.id = resumeId;

    localStorage.setItem(ALL_RESUMES_KEYS.id, this.id.toString());
  }

  saveShowSettingsToStorage() {
    localStorage.setItem(
      ALL_RESUMES_KEYS.showSettings,
      this.showSettings.toString(),
    );
  }

  load() {
    this.header.load(this.keys.sidebar.header);

    this.information.load(this.keys.sidebar.information);
    this.knowledge.load(this.keys.sidebar.knowledge);
    this.languages.load(this.keys.sidebar.languages);
    this.licenses.load(this.keys.sidebar.licenses);

    this.heading.load(this.keys.content.heading);
    this.schooling.load(this.keys.content.schooling);
    this.career.load(this.keys.content.career);

    this.color.load(this.keys.resume.color);
    this.sidebarWidth.load(this.keys.resume.sidebarWidth);
  }

  onMount() {
    this.theme.load(ALL_RESUMES_KEYS.darkTheme);
    this.theme.setThemeAttribute();
  }

  reset() {
    const keys = getAllStorageKeys(this.keys);

    for (const key of keys) {
      localStorage.removeItem(key);
    }

    this.load();
  }
}

function getAllStorageKeys(value: Keys): string[] {
  if (typeof value === "string") {
    return [value];
  }

  if (typeof value === "object" && value !== null) {
    return Object.values(value).flatMap(getAllStorageKeys);
  }

  return [];
}
