<script lang="ts">
    import type Languages from "./languages.svelte";
    import type Language from "./language.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";
    import Textarea from "../../../components/textarea/Textarea.svelte";

    interface Props {
        languages: Languages;
        language: Language;
    }

    let { languages, language }: Props = $props();

    let isUtilVisible = $state(false);
</script>

<li
    class="language"
    onmouseenter={() => (isUtilVisible = true)}
    onmouseleave={() => (isUtilVisible = false)}
>
    <UtilButton
        symbol="minus"
        onclick={() => languages.removeLanguage(language.id)}
        isVisible={isUtilVisible}
    />

    <Textarea
        id="language-{language.id}"
        bind:value={language.value}
        onblur={() => languages.saveLanguagesToStorage()}
    />
</li>

<style>
    .language {
        position: relative;
    }
</style>
