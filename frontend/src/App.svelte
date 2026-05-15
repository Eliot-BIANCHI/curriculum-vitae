<script lang="ts">
    import Sidebar from "./lib/features/sidebar/Sidebar.svelte";
    import Content from "./lib/features/content/Content.svelte";

    import Header from "./lib/features/sidebar/header/header.svelte";
    import Information from "./lib/features/sidebar/information/information.svelte";
    import Knowledge from "./lib/features/sidebar/knowledge/knowledge.svelte";
    import Languagues from "./lib/features/sidebar/languages/languages.svelte";
    import Licenses from "./lib/features/sidebar/licenses/licenses.svelte";

    import Heading from "./lib/features/content/heading/heading.svelte";
    import Schooling from "./lib/features/content/schooling/schooling.svelte";
    import Career from "./lib/features/content/career/career.svelte";

    import Board from "./lib/features/app/AppBoard.svelte";
    import AppBoard from "./lib/features/app/appBoard.svelte";

    const sidebar = {
        header: new Header(),
        information: new Information(),
        knowledge: new Knowledge(),
        languages: new Languagues(),
        licenses: new Licenses(),
    };

    const content = {
        heading: new Heading(),
        schooling: new Schooling(),
        career: new Career(),
    };

    const appBoard = new AppBoard();
</script>

<Sidebar {sidebar} {appBoard} />

<div class="middle-bar"></div>

<Content {content} {appBoard} />

<Board {appBoard} />

<style>
    .middle-bar {
        background-color: var(--app-color);
        border-radius: var(--radius-lg);
        margin-block: 20px;
        transition: background-color var(--transition);
        width: 2px;
    }
</style>
