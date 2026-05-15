import type Header from "./sidebar/header/header.svelte";
import type Information from "./sidebar/information/information.svelte";
import type Knowledge from "./sidebar/knowledge/knowledge.svelte";
import type Languagues from "./sidebar/languages/languages.svelte";
import type Licenses from "./sidebar/licenses/licenses.svelte";

import type Heading from "./content/heading/heading.svelte";
import type Schooling from "./content/schooling/schooling.svelte";
import type Career from "./content/career/career.svelte";

export interface Sidebar {
  header: Header;
  information: Information;
  knowledge: Knowledge;
  languages: Languagues;
  licenses: Licenses;
}

export interface Content {
  heading: Heading;
  schooling: Schooling;
  career: Career;
}
