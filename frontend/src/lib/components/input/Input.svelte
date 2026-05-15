<script lang="ts">
    interface Props {
        id: string;
        value: string;
        maxlength?: number;
        textAligned?: boolean;
        onblur: () => void;
    }

    let {
        id,
        value = $bindable(),
        maxlength,
        textAligned: aligned = false,
        onblur,
    }: Props = $props();
</script>

<input {id} class:aligned type="text" bind:value {maxlength} {onblur} />

<style>
    input {
        background-color: transparent;
        border: transparent;
        border-radius: var(--radius-sm);
        color: var(--text);
        field-sizing: content;
        font-family: sans-serif;
        font-size: var(--font-base);
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        transition: color var(--transition);

        &:focus {
            outline-color: var(--text);
        }

        &.aligned {
            text-align: center;
        }
    }
</style>
