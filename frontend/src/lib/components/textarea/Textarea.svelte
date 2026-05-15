<script lang="ts">
    import type { Font } from "../../features/content/context/title.svelte";

    interface Props {
        id: string;
        value: string;
        font?: Font;
        textAligned?: boolean;
        textColored?: boolean;
        textBolded?: boolean;
        onblur: () => void;
    }

    let {
        id,
        value = $bindable(),
        font = "md",
        textAligned: aligned = false,
        textColored: colored = false,
        textBolded: bolded = false,
        onblur,
    }: Props = $props();
</script>

<textarea
    {id}
    style="font-size: var(--font-{font});"
    class:aligned
    class:colored
    class:bolded
    bind:value
    {onblur}
></textarea>

<style>
    textarea {
        background-color: transparent;
        border: transparent;
        border-radius: var(--radius-sm);
        color: var(--text);
        field-sizing: content;
        font-family: sans-serif;
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        overflow: hidden;
        resize: none;
        transition: color var(--transition);
        width: 100%;

        &.aligned {
            text-align: center;
        }

        &.colored {
            color: var(--app-color);
        }

        &.bolded {
            font-weight: bold;
        }

        &:focus {
            outline-color: var(--text);
        }
    }
</style>
