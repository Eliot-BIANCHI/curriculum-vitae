<script lang="ts">
    import Header from "./header/Header.svelte";
    import Information from "./information/Information.svelte";
    import Languages from "./languages/Languages.svelte";
    import Licenses from "./licenses/Licenses.svelte";
    import Knowledge from "./knowledge/Knowledge.svelte";
    import Settings from "./settings/Settings.svelte";
    import type Resume from "../resume/resume.svelte";

    interface Props {
        resume: Resume;
    }

    let { resume }: Props = $props();
</script>

<aside class="sidebar">
    {#if resume.showSettings}
        <Settings {resume} />
    {/if}

    {#if resume.header.isVisible}
        <Header header={resume.header} />
    {/if}

    <div class="items">
        {#if resume.information.isVisible}
            <Information information={resume.information} />
        {/if}

        {#if resume.knowledge.isVisible}
            <Knowledge knowledge={resume.knowledge} />
        {/if}

        {#if resume.languages.isVisible}
            <Languages languages={resume.languages} />
        {/if}

        {#if resume.licenses.isVisible}
            <Licenses licenses={resume.licenses} />
        {/if}
    </div>
</aside>

<style>
    .sidebar {
        display: flex;
        flex-direction: column;
        gap: var(--gap-lg);
        padding-inline: 15px;
        position: relative;
        width: var(--sidebar-width);
    }

    .items {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
    }
</style>
