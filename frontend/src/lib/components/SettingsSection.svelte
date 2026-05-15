<script lang="ts">
    import type { Snippet } from "svelte";
    import Icon from "./Icon.svelte";

    interface Props {
        children?: Snippet;
        title: string;
        isVisible: boolean;
        onclick: () => void;
    }

    let { children, title, isVisible, onclick }: Props = $props();
</script>

<section class="settings-section">
    <h3 class="title">
        {title}
        <div>
            <button class="toggle-visibility" {onclick}>
                <Icon name={isVisible ? "eyeOpened" : "eyeClosed"} />
            </button>
        </div>
    </h3>

    {#if children !== undefined}
        {@render children()}
    {/if}
</section>

<style>
    .settings-section {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);

        & > .title {
            color: var(--text);
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: var(--font-md);
            margin-block: 0;
            transition: color var(--transition);

            & .toggle-visibility {
                background-color: var(--bg-primary);
                border: none;
                border-radius: var(--radius-sm);
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                outline: 2px solid transparent;
                outline-offset: var(--offset-md);
                transition: background-color var(--transition);

                &:hover {
                    background-color: var(--bg-secondary);
                }

                &:focus-visible {
                    outline-color: var(--text);
                    z-index: 1;
                }
            }
        }
    }
</style>
