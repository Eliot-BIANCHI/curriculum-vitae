<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Skills from "../skills/skills.svelte";

    interface Props {
        skills: Skills;
    }

    let { skills }: Props = $props();
</script>

<SettingsSection
    title="Compétences"
    isVisible={skills.isVisible}
    onclick={() => skills.updateIsVisible()}
></SettingsSection>
