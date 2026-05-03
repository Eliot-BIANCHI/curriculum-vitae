<script lang="ts">
    import type Languages from "./languages.svelte";
    import type Language from "./language.svelte";

    interface Props {
        languages: Languages;
        language: Language;
    }

    let { languages, language }: Props = $props();
</script>

<li class="language">
    <button
        onclick={() => languages.removeLanguage(language.id)}
        class="remove-language"
    >
        -
    </button>
    <span
        contenteditable="true"
        bind:innerText={language.value}
        onblur={() => languages.saveLanguagesToStorage()}
    >
        {language.value}
    </span>
</li>

<style>
    .language {
        display: inline-block;
        white-space: pre-line;

        & .remove-language {
            background-color: var(--red-1);
            border: none;
            border-radius: 5px;
            cursor: pointer;
            height: 20px;
            opacity: 0;
            outline: 2px solid transparent;
            outline-offset: var(--offset-sm);
            position: absolute;
            right: 10px;
            transition:
                background-color var(--transition),
                opacity var(--transition);
            width: 20px;

            &:hover {
                background-color: var(--red-2);
            }

            &:focus-visible {
                opacity: 1;
                outline-color: var(--app-color);
            }
        }

        &:hover .remove-language {
            opacity: 1;
        }
    }

    @media print {
        .remove-language {
            display: none;
        }
    }
</style>
