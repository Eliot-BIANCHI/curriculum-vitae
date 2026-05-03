<script lang="ts">
    import type { Snippet } from "svelte";

    import eyeClosed from "../../assets/icons/eye-closed.svg";
    import eyeOpened from "../../assets/icons/eye-opened.svg";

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
                <img src={isVisible ? eyeOpened : eyeClosed} alt="eye" />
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
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-block: 0;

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
                    outline-color: var(--app-color);
                    z-index: 1;
                }
            }
        }
    }
</style>
