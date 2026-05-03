<script lang="ts">
    import type Languages from "./languages.svelte";
    import Language from "./Language.svelte";

    interface Props {
        languages: Languages;
    }

    let { languages }: Props = $props();
</script>

<article class="languages-container">
    <h4
        class="item-title"
        contenteditable="true"
        bind:textContent={languages.title}
        onblur={() => languages.saveTitleToStorage()}
    >
        {languages.title}
    </h4>
    <button onclick={() => languages.addLanguages()} class="add-language">
        +
    </button>
    <ul class="languages">
        {#each languages.languages as language (language.id)}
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

    .add-language {
        background-color: var(--green-1);
        border: none;
        border-radius: 5px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 20px;
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        position: absolute;
        top: 0;
        right: 10px;
        transition: background-color var(--transition);
        width: 20px;

        &:hover {
            background-color: var(--green-2);
        }

        &:focus-visible {
            outline-color: var(--app-color);
        }
    }

    @media print {
        .add-language {
            display: none;
        }
    }
</style>
