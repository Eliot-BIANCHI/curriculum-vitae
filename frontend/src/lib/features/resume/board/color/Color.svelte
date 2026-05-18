<script lang="ts">
    import Color, { COLORS } from "./color.svelte";

    interface Props {
        color: Color;
    }

    let { color }: Props = $props();
</script>

<section class="change-app-colors-container">
    <h3 class="title">Couleur</h3>
    <div class="change-app-colors">
        {#each COLORS as appColor}
            <button
                class="color"
                class:active={color.current === appColor}
                style:background-color={appColor}
                aria-label="change-color"
                onclick={() => color.changeCurrent(appColor)}
            ></button>
        {/each}
    </div>
</section>

<style>
    .change-app-colors-container .title {
        color: var(--text);
        font-size: var(--font-md);
        margin-block: 0;
        transition: color var(--transition);
    }

    .change-app-colors {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-template-rows: repeat(2, 40px);
        place-items: center;
    }

    .color {
        aspect-ratio: 1 / 1;
        border: 2px solid var(--bg-primary);
        border-radius: var(--radius-sm);
        cursor: pointer;
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        transition: border-color var(--transition);
        width: 27px;

        &:hover {
            border-color: var(--text);
        }

        &:focus-visible {
            outline-color: var(--text);
        }

        &.active {
            border-color: var(--text);
        }
    }
</style>
