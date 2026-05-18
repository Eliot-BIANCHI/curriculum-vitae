<script lang="ts">
    import Icon from "../../../components/Icon.svelte";
    import printSettings from "../../../../assets/print-settings.svg";

    let dialog: HTMLDialogElement;

    let isOpened = $state(false);

    $effect(() => {
        if (isOpened) {
            dialog.showModal();
        } else {
            dialog.close();
        }
    });

    function onpointerdown(e: PointerEvent) {
        e.stopPropagation();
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

    function onclose() {
        isOpened = false;
    }
</script>

<button class="help" onclick={() => (isOpened = true)}>
    Aide
    <Icon name="lightbulb" />
</button>

<dialog bind:this={dialog} class="help-modal" {onclose} {onpointerdown}>
    <section class="modal-container">
        <button class="close-modal" onclick={onclose}>
            <Icon name="cross" />
        </button>

        <h3 class="title">Aide</h3>

        <img src={printSettings} alt="print-settings" />

        <ul class="tips">
            <li class="tip">Ne pas mettre de marge</li>
            <li class="tip">Décocher "Imprimer en-têtes et pieds de page"</li>
            <li class="tip">Cocher "Imprimer les arrières-plans"</li>
        </ul>
    </section>
</dialog>

<style>
    .help {
        background-color: var(--bg-primary);
        border: none;
        border-radius: var(--radius-md);
        color: var(--text);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: var(--gap-base);
        font-size: var(--font-md);
        margin-inline: auto;
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        padding: 7px 10px;
        transition:
            background-color var(--transition),
            color var(--transition);

        &:hover {
            background-color: var(--bg-secondary);
        }

        &:focus-visible {
            outline-color: var(--text);
        }
    }

    .help-modal {
        background-color: var(--bg-tertiary);
        border: none;
        border-radius: var(--radius-md);
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        transition: background-color var(--transition);

        &:focus-visible {
            outline-color: var(--text);
        }

        &::backdrop {
            opacity: 0;
        }
    }

    .modal-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
    }

    .title {
        color: var(--text);
        font-size: var(--font-lg);
        margin-block: 0;
        text-align: center;
        transition: color var(--transition);
    }

    .tips {
        color: var(--text);
        display: flex;
        flex-direction: column;
        gap: var(--gap-sm);
        font-size: var(--font-md);
        list-style: none;
        margin-block: 0;
        padding-left: 20px;
        transition: color var(--transition);

        & .tip {
            position: relative;

            &::before {
                aspect-ratio: 1 / 1;
                background-color: var(--text);
                border-radius: var(--radius-round);
                content: "";
                display: inline-block;
                position: absolute;
                top: 50%;
                left: -15px;
                transition: background-color var(--transition);
                translate: 0 -50%;
                width: 5px;
            }
        }
    }

    .close-modal {
        aspect-ratio: 1 / 1;
        background-color: var(--red-1);
        border: none;
        border-radius: var(--radius-round);
        cursor: pointer;
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        position: absolute;
        top: 10px;
        right: 10px;
        width: 30px;

        &:hover {
            background-color: var(--red-2);
        }

        &:focus-visible {
            outline-color: var(--text);
        }
    }
</style>
