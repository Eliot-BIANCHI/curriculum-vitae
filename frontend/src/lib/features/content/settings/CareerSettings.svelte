<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Career from "../career/career.svelte";
    import Toggle from "../../../components/Toggle.svelte";

    interface Props {
        career: Career;
    }

    let { career }: Props = $props();
</script>

<SettingsSection
    title="Expériences"
    isVisible={career.isVisible}
    onclick={() => career.updateIsVisible()}
>
    <ul class="settings">
        <li class="setting">
            <Toggle
                id="periods-above-experiences"
                label="Dates en haut"
                bind:checked={career.arePeriodsAboveExperiences}
                onchange={() => career.updateArePeriodsAboveExperiences()}
            />
        </li>
    </ul>
</SettingsSection>

<style>
    .settings {
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
