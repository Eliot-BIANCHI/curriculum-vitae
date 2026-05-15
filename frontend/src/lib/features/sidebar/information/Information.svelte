<script lang="ts">
    import Input from "../../../components/input/Input.svelte";
    import SidebarItem from "../../../components/input/SidebarItem.svelte";
    import type Information from "./information.svelte";

    interface Props {
        information: Information;
    }

    let { information }: Props = $props();
</script>

<article class="information-container">
    <SidebarItem
        id="information-title"
        bind:value={information.title}
        onblur={() => information.saveTitleToStorage()}
    />

    <address class="information">
        {#if information.email.active}
            <Input
                id="information-email"
                bind:value={information.email.value}
                onblur={() => information.updateEmail()}
            />
        {/if}
        {#if information.phone.active}
            <Input
                id="information-phone"
                bind:value={information.phone.value}
                maxlength={17}
                onblur={() => information.updatePhone()}
            />
        {/if}
        {#if information.city.active}
            <Input
                id="information-city"
                bind:value={information.city.value}
                onblur={() => information.updateCity()}
            />
        {/if}
    </address>
</article>

<style>
    .information-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .information {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        font-size: var(--font-md);
        font-style: normal;
    }
</style>
