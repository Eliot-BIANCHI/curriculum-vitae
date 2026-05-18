<script lang="ts">
    import Heading from "./heading/Heading.svelte";
    import Schooling from "./schooling/Schooling.svelte";
    import Career from "./career/Career.svelte";
    import Settings from "./settings/Settings.svelte";
    import type Resume from "../resume/resume.svelte";

    interface Props {
        resume: Resume;
    }

    let { resume }: Props = $props();
</script>

<main class="content">
    {#if resume.showSettings}
        <Settings {resume} />
    {/if}

    {#if resume.heading.isVisible}
        <Heading heading={resume.heading} />
    {/if}

    {#if resume.schooling.isVisible}
        <Schooling schooling={resume.schooling} />
    {/if}

    {#if resume.career.isVisible}
        <Career career={resume.career} />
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
