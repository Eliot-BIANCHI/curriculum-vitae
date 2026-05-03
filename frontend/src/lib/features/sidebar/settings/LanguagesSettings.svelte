<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import type Languages from "../languages/languages.svelte";

    interface Props {
        languages: Languages;
    }

    let { languages }: Props = $props();
</script>

<SettingsSection
    title="Langue(s)"
    isVisible={languages.isVisible}
    onclick={() => languages.updateIsVisible()}
></SettingsSection>
