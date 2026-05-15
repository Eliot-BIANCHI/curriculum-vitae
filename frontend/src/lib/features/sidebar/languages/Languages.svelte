<script lang="ts">
    import type Languages from "./languages.svelte";
    import Language from "./Language.svelte";
    import SidebarItem from "../../../components/input/SidebarItem.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";

    interface Props {
        languages: Languages;
    }

    let { languages }: Props = $props();

    let isUtilVisible = $state(false);
</script>

<article
    class="languages-container"
    onmouseenter={() => (isUtilVisible = true)}
    onmouseleave={() => (isUtilVisible = false)}
>
    <SidebarItem
        id="languages-title"
        bind:value={languages.title}
        onblur={() => languages.saveTitleToStorage()}
    />

    <UtilButton
        symbol="plus"
        onclick={() => languages.addLanguages()}
        isVisible={isUtilVisible}
    />

    <ul class="languages">
        {#each languages.items as language (language.id)}
            <Language {languages} {language} />
        {/each}
    </ul>
</article>

<style>
    .languages-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .languages {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
