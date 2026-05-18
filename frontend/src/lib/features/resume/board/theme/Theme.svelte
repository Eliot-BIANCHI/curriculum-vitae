<script lang="ts">
    import Icon from "../../../../components/Icon.svelte";
    import type Theme from "./theme.svelte";

    interface Props {
        theme: Theme;
    }

    let { theme }: Props = $props();
</script>

<button
    class="toggle-theme"
    onclick={() => theme.changeTheme()}
    aria-label="toggle-light-dark-theme"
>
    <span class="theme" class:dark-theme={theme.darkTheme}>
        <Icon name={theme.darkTheme ? "moon" : "sun"} />
    </span>
</button>

<style>
    .toggle-theme {
        background-color: var(--bg-primary);
        border: 2px solid var(--text);
        border-radius: var(--radius-round);
        cursor: pointer;
        height: 32px;
        min-height: 32px;
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        position: relative;
        transition:
            background-color var(--transition),
            border-color var(--transition);
        width: 60px;

        &:hover {
            background-color: var(--bg-secondary);
        }

        &:focus-visible {
            outline-color: var(--text);
        }
    }

    .theme {
        aspect-ratio: 1 / 1;
        background-color: var(--bg-secondary);
        background-image: url("/icons/sun.svg");
        background-repeat: no-repeat;
        background-position: center;
        border-radius: var(--radius-round);
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 2px;
        left: 4px;
        width: 24px;
        transition:
            background-color var(--transition),
            translate 250ms;

        &.dark-theme {
            translate: 100%;
        }
    }

    @media (prefers-color-scheme: dark) {
        .theme {
            background-image: url("/icons/moon.svg");
            translate: 100%;
        }
    }
</style>
