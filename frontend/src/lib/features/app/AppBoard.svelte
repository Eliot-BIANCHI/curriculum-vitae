<script lang="ts">
    import Help from "./Help.svelte";
    import Theme from "./theme/Theme.svelte";
    import Color from "./color/Color.svelte";
    import SidebarWidth from "./sidebar-width/SidebarWidth.svelte";
    import Toggle from "../../components/Toggle.svelte";
    import Icon from "../../components/Icon.svelte";
    import type AppBoard from "./appBoard.svelte";
    import { onMount } from "svelte";

    interface Props {
        appBoard: AppBoard;
    }

    let { appBoard }: Props = $props();

    function confirmReset() {
        if (confirm("Êtes-vous sûr(e) de vouloir réinitialiser le CV ?")) {
            reset();
        }
    }

    function reset() {
        localStorage.clear();
        window.location.reload();
    }

    onMount(() => {
        appBoard.theme.setThemeAttribute();
        appBoard.color.setThemeAttribute();
        appBoard.sidebarWidth.changeWidth();
    });
</script>

<div class="app-board">
    <button class="download" onclick={() => window.print()}>
        Télécharger
        <Icon name="download" />
    </button>

    <Toggle
        id="show-settings"
        label="Paramètres"
        bind:checked={appBoard.showSettings}
        onchange={() => appBoard.saveShowSettingsToStorage()}
    />

    {#if appBoard.showSettings}
        <Help />

        <Theme theme={appBoard.theme} />

        <Color color={appBoard.color} />

        <SidebarWidth sidebarWidth={appBoard.sidebarWidth} />

        <button class="reset" onclick={confirmReset}>
            Réinitialiser
            <Icon name="reset" />
        </button>
    {/if}
</div>

<style>
    .app-board {
        background-color: var(--bg-tertiary);
        border-radius: var(--radius-sm);
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        max-width: 180px;
        padding: 15px;
        position: fixed;
        top: 10px;
        right: 200px;
        transition: background-color var(--transition);
        width: 180px;
    }

    .download,
    .reset {
        background-color: var(--bg-primary);
        border: none;
        border-radius: var(--radius-md);
        color: var(--text);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: var(--gap-base);
        font-size: var(--font-md);
        margin-inline: auto;
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        padding: 7px 10px;
        transition:
            background-color var(--transition),
            color var(--transition);

        &:hover {
            background-color: var(--bg-secondary);
        }

        &:focus-visible {
            outline-color: var(--text);
        }
    }

    @media print {
        .app-board {
            display: none;
        }
    }
</style>
