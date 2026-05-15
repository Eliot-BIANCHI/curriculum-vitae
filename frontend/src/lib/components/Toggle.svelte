<script lang="ts">
    interface Props {
        id: string;
        label: string;
        checked: boolean;
        onchange: () => void;
    }

    let { id, label, checked = $bindable(), onchange }: Props = $props();
</script>

<input {id} type="checkbox" bind:checked {onchange} />
<label for={id}>{label}</label>

<style>
    input {
        position: absolute;
        top: -9999px;
        left: -9999px;
    }

    label {
        color: var(--text);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: var(--gap-base);
        font-size: var(--font-md);
        position: relative;
        transition: color var(--transition);

        &::before {
            background-color: var(--red-1);
            border-radius: var(--radius-round);
            content: "";
            height: 25px;
            outline: 2px solid transparent;
            outline-offset: var(--offset-sm);
            transition: background-color var(--transition);
            width: 44px;
        }

        &::after {
            background-color: var(--bg-primary);
            border-radius: var(--radius-round);
            content: "";
            height: 17px;
            position: absolute;
            top: 4px;
            left: 5px;
            transition:
                background-color var(--transition),
                translate var(--transition);
            width: 17px;
        }

        &:hover::before {
            background-color: var(--red-2);
        }
    }

    input:checked + label {
        &::before {
            background-color: var(--green-1);
        }

        &::after {
            translate: 100%;
        }

        &:hover::before {
            background-color: var(--green-2);
        }
    }

    input:focus-visible + label::before {
        outline-color: var(--text);
    }
</style>
