import type Header from "./header/header.svelte";
import type Information from "./information/information.svelte";
import type Skills from "./skills/skills.svelte";
import type Languagues from "./languages/languages.svelte";
import type Licenses from "./licenses/licenses.svelte";

export interface Sidebar {
  header: Header;
  information: Information;
  skills: Skills;
  languages: Languagues;
  licenses: Licenses;
}

export interface Field {
  value: string;
  active: boolean;
}
