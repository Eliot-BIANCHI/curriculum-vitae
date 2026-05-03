<script lang="ts">
    import Sidebar from "./lib/features/sidebar/Sidebar.svelte";
    import Content from "./lib/features/content/Content.svelte";

    import Header from "./lib/features/sidebar/header/header.svelte";
    import Information from "./lib/features/sidebar/information/information.svelte";
    import Skills from "./lib/features/sidebar/skills/skills.svelte";
    import Languagues from "./lib/features/sidebar/languages/languages.svelte";
    import Licenses from "./lib/features/sidebar/licenses/licenses.svelte";

    const sidebar = {
        header: new Header(),
        information: new Information(),
        skills: new Skills(),
        languages: new Languagues(),
        licenses: new Licenses(),
    };
</script>

<Sidebar {sidebar} />

<div class="middle-bar"></div>

<Content />

<style>
    .middle-bar {
        background-color: hsl(120, 45%, 52%);
        border-radius: var(--radius-lg);
        margin-block: 20px;
        width: 2px;
    }
</style>
