<script lang="ts">
    import Licenses from "./licenses.svelte";
    import Textarea from "../../../components/textarea/Textarea.svelte";
    import SidebarItem from "../../../components/input/SidebarItem.svelte";

    interface Props {
        licenses: Licenses;
    }

    let { licenses }: Props = $props();
</script>

<article class="licenses-container">
    <SidebarItem
        id="licenses-title"
        bind:value={licenses.title}
        onblur={() => licenses.saveTitleToStorage()}
    />

    <ul class="licenses">
        {#if licenses.moped.active}
            <li class="license">
                <Textarea
                    id="license-moped"
                    bind:value={licenses.moped.value}
                    onblur={() => licenses.updateMopedLicense()}
                />
            </li>
        {/if}
        {#if licenses.motorcycle.active}
            <li class="license">
                <Textarea
                    id="license-motorcycle"
                    bind:value={licenses.motorcycle.value}
                    onblur={() => licenses.updateMotorcycleLicense()}
                />
            </li>
        {/if}
        {#if licenses.car.active}
            <li class="license">
                <Textarea
                    id="license-car"
                    bind:value={licenses.car.value}
                    onblur={() => licenses.updateCarLicense()}
                />
            </li>
        {/if}
        {#if licenses.heavyTruck.active}
            <li class="license">
                <Textarea
                    id="license-heavy-truck"
                    bind:value={licenses.heavyTruck.value}
                    onblur={() => licenses.updateHeavyTruckLicense()}
                />
            </li>
        {/if}
        {#if licenses.passengerTransport.active}
            <li class="license">
                <Textarea
                    id="license-passenger-transport"
                    bind:value={licenses.passengerTransport.value}
                    onblur={() => licenses.updatePassengerTransportLicense()}
                />
            </li>
        {/if}
        {#if licenses.trailer.active}
            <li class="license">
                <Textarea
                    id="license-trailer"
                    bind:value={licenses.trailer.value}
                    onblur={() => licenses.updateTrailerLicense()}
                />
            </li>
        {/if}
    </ul>
</article>

<style>
    .licenses-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .licenses {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
