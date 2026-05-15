<script lang="ts">
    import Header from "./header/Header.svelte";
    import Information from "./information/Information.svelte";
    import Languages from "./languages/Languages.svelte";
    import Licenses from "./licenses/Licenses.svelte";
    import Knowledge from "./knowledge/Knowledge.svelte";
    import Settings from "./settings/Settings.svelte";
    import type { Sidebar } from "../utils";
    import type AppBoard from "../app/appBoard.svelte";

    interface Props {
        sidebar: Sidebar;
        appBoard: AppBoard;
    }

    let { sidebar, appBoard }: Props = $props();
</script>

<aside class="sidebar">
    {#if appBoard.showSettings}
        <Settings {sidebar} />
    {/if}

    {#if sidebar.header.isVisible}
        <Header header={sidebar.header} />
    {/if}

    <div class="items">
        {#if sidebar.information.isVisible}
            <Information information={sidebar.information} />
        {/if}

        {#if sidebar.knowledge.isVisible}
            <Knowledge knowledge={sidebar.knowledge} />
        {/if}

        {#if sidebar.languages.isVisible}
            <Languages languages={sidebar.languages} />
        {/if}

        {#if sidebar.licenses.isVisible}
            <Licenses licenses={sidebar.licenses} />
        {/if}
    </div>
</aside>

<style>
    .sidebar {
        display: flex;
        flex-direction: column;
        gap: var(--gap-lg);
        padding-inline: 15px;
        position: relative;
        width: var(--sidebar-width);
    }

    .items {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
    }
</style>
