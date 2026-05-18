<script lang="ts">
    import Icon from "../../../../components/Icon.svelte";
    import SidebarWidth, { MAX_WIDTH, MIN_WIDTH } from "./sidebarWidth.svelte";

    interface Props {
        sidebarWidth: SidebarWidth;
    }

    let { sidebarWidth }: Props = $props();
</script>

<section class="change-sidebar-width-container">
    <h3 class="title">Largeur barre latéral</h3>

    <div class="change-sidebar-width">
        <button
            class="change-width-btn"
            onclick={() => sidebarWidth.decreaseWidth()}
            disabled={sidebarWidth.current === MIN_WIDTH}
        >
            <Icon name="chevron-left" />
        </button>

        <span class="current-width">{sidebarWidth.current}</span>

        <button
            class="change-width-btn"
            onclick={() => sidebarWidth.increaseWidth()}
            disabled={sidebarWidth.current === MAX_WIDTH}
        >
            <Icon name="chevron-right" />
        </button>
    </div>
</section>

<style>
    .change-sidebar-width-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);

        & .title {
            color: var(--text);
            font-size: var(--font-md);
            margin-block: 0;
            transition: color var(--transition);
        }
    }

    .change-sidebar-width {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--gap-md);

        & .current-width {
            color: var(--text);
            font-size: var(--font-lg);
            transition: color var(--transition);
        }

        & .change-width-btn {
            background-color: var(--bg-primary);
            border: none;
            border-radius: var(--radius-md);
            color: var(--text);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: var(--font-md);
            outline: 2px solid transparent;
            outline-offset: var(--offset-md);
            transition:
                background-color var(--transition),
                color var(--transition),
                opacity var(--transition);

            &:hover:not(:disabled) {
                background-color: var(--bg-secondary);
            }

            &:focus-visible {
                outline-color: var(--text);
            }

            &:disabled {
                cursor: not-allowed;
                opacity: 0.6;
            }
        }
    }
</style>
