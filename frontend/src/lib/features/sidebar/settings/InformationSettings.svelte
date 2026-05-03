<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Information from "../information/information.svelte";
    import Toggle from "../../../components/Toggle.svelte";

    interface Props {
        information: Information;
    }

    let { information }: Props = $props();
</script>

<SettingsSection
    title="Informations"
    isVisible={information.isVisible}
    onclick={() => information.updateIsVisible()}
>
    <ul class="settings">
        <li class="setting">
            <Toggle
                id="email"
                label="Email"
                bind:checked={information.email.active}
                onchange={() => information.updateEmail()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="phone"
                label="Téléphone"
                bind:checked={information.phone.active}
                onchange={() => information.updatePhone()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="city"
                label="City"
                bind:checked={information.city.active}
                onchange={() => information.updateCity()}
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
