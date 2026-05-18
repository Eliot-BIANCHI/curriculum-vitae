<script lang="ts">
    import type Title from "../context/title.svelte";
    import Toggle from "../../../components/Toggle.svelte";
    import type { Font } from "../context/title.svelte";
    import type Field from "../../field.svelte";

    interface Props {
        id: number;
        context: "training" | "experience";
        title: Title;
        place: Field;
        detail: Field;
        onchange: () => void;
        opened: boolean;
        onclose: () => void;
    }

    let {
        id,
        context,
        title,
        place,
        detail,
        onchange,
        opened,
        onclose,
    }: Props = $props();

    let dialog: HTMLDialogElement;

    $effect(() => {
        if (opened) {
            dialog.show();
        } else {
            dialog.close();
        }
    });

    const FONTS: Font[] = ["md", "lg", "xl"];

    const BOLDED: boolean[] = [false, true];

    const COLORED: boolean[] = [false, true];

    function onkeydown(event: KeyboardEvent) {
        const key = event.key;

        if (key === "Escape") {
            onclose();
        }
    }

    function onmousedown(e: MouseEvent) {
        const dialogDimensions = dialog.getBoundingClientRect();
        if (
            e.clientX < dialogDimensions.left ||
            e.clientX > dialogDimensions.right ||
            e.clientY < dialogDimensions.top ||
            e.clientY > dialogDimensions.bottom
        ) {
            onclose();
        }
    }
</script>

<svelte:window {onkeydown} {onmousedown} />

<dialog class="context context-{context}" bind:this={dialog} {onclose}>
    <h4 class="title">Titre</h4>

    <ul class="settings">
        <li class="font-setting">
            {#each FONTS as font}
                <button
                    style="font-size: var(--font-{font});"
                    class="setting-btn"
                    class:active={title.font === font}
                    onclick={() => {
                        title.setFont(font);
                        onchange();
                    }}
                >
                    A
                </button>
            {/each}
        </li>

        <li class="weight-setting">
            {#each BOLDED as bolded}
                <button
                    class="setting-btn"
                    class:active={title.bolded === bolded}
                    class:bolded
                    onclick={() => {
                        title.bolded = bolded;
                        onchange();
                    }}
                >
                    B
                </button>
            {/each}
        </li>

        <li class="color-setting">
            {#each COLORED as colored}
                <button
                    class="setting-btn"
                    class:active={title.colored === colored}
                    class:colored
                    onclick={() => {
                        title.colored = colored;
                        onchange();
                    }}
                >
                    T
                </button>
            {/each}
        </li>

        <li class="setting-place">
            <Toggle
                id="{context}-{id}-place"
                label="Lieu"
                bind:checked={place.active}
                onchange={() => onchange()}
            />
        </li>

        <li class="setting-detail">
            <Toggle
                id="{context}-{id}-detail"
                label="Détails"
                bind:checked={detail.active}
                onchange={() => onchange()}
            />
        </li>
    </ul>
</dialog>

<style>
    .context {
        background-color: var(--bg-tertiary);
        border: none;
        border-radius: var(--radius-md);
        margin: 0;
        margin-left: auto;
        transition: background var(--transition);
        translate: 195px -25%;

        &::before {
            border-top: 20px solid transparent;
            border-bottom: 20px solid transparent;
            border-left: 20px solid var(--bg-tertiary);
            content: "";
            height: 0;
            position: absolute;
            top: 50%;
            left: 0;
            rotate: 180deg;
            transition: border-left-color var(--transition);
            translate: -95% -50%;
            width: 0;
        }
    }

    .title {
        color: var(--text);
        margin-block: 0 10px;

        transition: color var(--transition);
    }

    .settings {
        display: flex;
        flex-direction: column;
        gap: var(--gap-sm);
        list-style: none;
        margin-block: 0;
        padding-left: 0;

        & :is(.font-setting, .weight-setting, .color-setting) {
            display: flex;
            gap: var(--gap-sm);
        }

        & .setting-place {
            margin-top: 15px;
        }

        & .setting-detail {
            margin-top: 5px;
        }
    }

    .setting-btn {
        aspect-ratio: 1 / 1;
        background-color: var(--bg-primary);
        border: none;
        border-radius: var(--radius-sm);
        color: var(--text);
        cursor: pointer;
        font-size: var(--font-md);
        font-weight: normal;
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        transition:
            background-color var(--transition),
            color var(--transition);
        width: 40px;

        &.active {
            background-color: var(--bg-secondary);
        }

        &:hover {
            background-color: var(--bg-tertiary);
        }

        &:focus-visible {
            outline-color: var(--text);
            z-index: 1;
        }

        &.colored {
            color: var(--app-color);
        }

        &.bolded {
            font-weight: bolder;
        }
    }

    @media print {
        .context {
            display: none;
        }
    }
</style>
