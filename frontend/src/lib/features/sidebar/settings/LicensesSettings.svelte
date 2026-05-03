<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Licenses from "../licenses/licenses.svelte";
    import Toggle from "../../../components/Toggle.svelte";

    interface Props {
        licenses: Licenses;
    }

    let { licenses }: Props = $props();
</script>

<SettingsSection
    title="Permis"
    isVisible={licenses.isVisible}
    onclick={() => licenses.updateIsVisible()}
>
    <ul class="settings">
        <li class="setting">
            <Toggle
                id="moped-license"
                label="Permis AM"
                bind:checked={licenses.moped.active}
                onchange={() => licenses.updateMopedLicense()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="motorcycle-license"
                label="Permis A"
                bind:checked={licenses.motorcycle.active}
                onchange={() => licenses.updateMotorcycleLicense()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="car-license"
                label="Permis B"
                bind:checked={licenses.car.active}
                onchange={() => licenses.updateCarLicense()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="heavy-truck-license"
                label="Permis C"
                bind:checked={licenses.heavyTruck.active}
                onchange={() => licenses.updateHeavyTruckLicense()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="passenger-transport-license"
                label="Permis D"
                bind:checked={licenses.passengerTransport.active}
                onchange={() => licenses.updatePassengerTransportLicense()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="trailer-license"
                label="Permis E"
                bind:checked={licenses.trailer.active}
                onchange={() => licenses.updateTrailerLicense()}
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
