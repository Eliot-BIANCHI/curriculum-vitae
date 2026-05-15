<script lang="ts">
    interface Props {
        id: string;
        value: string;
        onblur: () => void;
    }

    let { id, value = $bindable(), onblur }: Props = $props();
</script>

<div class="sidebar-item">
    <input {id} type="text" bind:value {onblur} />
</div>

<style>
    .sidebar-item {
        display: flex;
        align-items: center;
        gap: var(--gap-base);

        &::before,
        &::after {
            background-color: var(--text);
            content: "";
            flex-grow: 1;
            height: 1px;
            transition: background-color var(--transition);
        }
    }

    input {
        background-color: transparent;
        border: transparent;
        border-radius: var(--radius-sm);
        color: var(--text);
        field-sizing: content;
        font-family: sans-serif;
        font-size: var(--font-base);
        font-weight: 600;
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        transition: color var(--transition);

        &:focus {
            outline-color: var(--text);
        }
    }
</style>
