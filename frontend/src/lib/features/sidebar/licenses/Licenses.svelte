<script lang="ts">
    import Licenses from "./licenses.svelte";

    interface Props {
        licenses: Licenses;
    }

    let { licenses }: Props = $props();
</script>

<article class="licenses-container">
    <h4
        class="item-title"
        contenteditable="true"
        bind:textContent={licenses.title}
        onblur={() => licenses.saveTitleToStorage()}
    >
        {licenses.title}
    </h4>
    <ul class="licenses">
        {#if licenses.moped.active}
            <li
                class="license license-moped"
                contenteditable="true"
                bind:textContent={licenses.moped.value}
                onblur={() => licenses.updateMopedLicense()}
            ></li>
        {/if}
        {#if licenses.motorcycle.active}
            <li
                class="license license-motorcycle"
                contenteditable="true"
                bind:textContent={licenses.motorcycle.value}
                onblur={() => licenses.updateMotorcycleLicense()}
            ></li>
        {/if}
        {#if licenses.car.active}
            <li
                class="license license-car"
                contenteditable="true"
                bind:textContent={licenses.car.value}
                onblur={() => licenses.updateCarLicense()}
            ></li>
        {/if}
        {#if licenses.heavyTruck.active}
            <li
                class="license license-heavy-truck"
                contenteditable="true"
                bind:textContent={licenses.heavyTruck.value}
                onblur={() => licenses.updateHeavyTruckLicense()}
            ></li>
        {/if}
        {#if licenses.passengerTransport.active}
            <li
                class="license license-passenger-transport"
                contenteditable="true"
                bind:textContent={licenses.passengerTransport.value}
                onblur={() => licenses.updatePassengerTransportLicense()}
            ></li>
        {/if}
        {#if licenses.trailer.active}
            <li
                class="license license-trailer"
                contenteditable="true"
                bind:textContent={licenses.trailer.value}
                onblur={() => licenses.updateTrailerLicense()}
            ></li>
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
