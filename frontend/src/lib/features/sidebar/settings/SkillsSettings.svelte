<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Knowledge from "../knowledge/knowledge.svelte";

    interface Props {
        knowledge: Knowledge;
    }

    let { knowledge }: Props = $props();
</script>

<SettingsSection
    title="Compétences"
    isVisible={knowledge.isVisible}
    onclick={() => knowledge.updateIsVisible()}
></SettingsSection>
