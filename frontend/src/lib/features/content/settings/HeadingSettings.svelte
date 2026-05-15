<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Heading from "../heading/heading.svelte";
    import Toggle from "../../../components/Toggle.svelte";

    interface Props {
        heading: Heading;
    }

    let { heading }: Props = $props();
</script>

<SettingsSection
    title="En-tête"
    isVisible={heading.isVisible}
    onclick={() => heading.updateIsVisible()}
>
    <ul class="settings">
        <li class="setting">
            <Toggle
                id="main-heading"
                label="Sous en-tête"
                bind:checked={heading.subTitle.active}
                onchange={() => heading.updateSubTitle()}
            />
        </li>
    </ul>
</SettingsSection>

<style>
    .settings {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
