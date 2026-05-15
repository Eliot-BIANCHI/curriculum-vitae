<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Schooling from "../schooling/schooling.svelte";
    import Toggle from "../../../components/Toggle.svelte";

    interface Props {
        schooling: Schooling;
    }

    let { schooling }: Props = $props();
</script>

<SettingsSection
    title="Formation"
    isVisible={schooling.isVisible}
    onclick={() => schooling.updateIsVisible()}
>
    <ul class="settings">
        <li class="setting">
            <Toggle
                id="periods-above-trainings"
                label="Dates en haut"
                bind:checked={schooling.arePeriodsAboveTrainings}
                onchange={() => schooling.updateArePeriodsAboveTrainings()}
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
