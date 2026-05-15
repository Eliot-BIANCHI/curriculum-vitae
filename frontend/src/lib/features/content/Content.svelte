<script lang="ts">
    import Heading from "./heading/Heading.svelte";
    import Schooling from "./schooling/Schooling.svelte";
    import Career from "./career/Career.svelte";
    import Settings from "./settings/Settings.svelte";
    import type { Content } from "../utils";
    import type AppBoard from "../app/appBoard.svelte";

    interface Props {
        content: Content;
        appBoard: AppBoard;
    }

    let { content, appBoard }: Props = $props();
</script>

<main class="content">
    {#if appBoard.showSettings}
        <Settings {content} />
    {/if}

    {#if content.heading.isVisible}
        <Heading heading={content.heading} />
    {/if}

    {#if content.schooling.isVisible}
        <Schooling schooling={content.schooling} />
    {/if}

    {#if content.career.isVisible}
        <Career career={content.career} />
    {/if}
</main>

<style>
    .content {
        display: flex;
        flex-direction: column;
        gap: var(--gap-lg);
        padding-inline: 15px 20px;
        position: relative;
        width: var(--content-width);
    }
</style>
