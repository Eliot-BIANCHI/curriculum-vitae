<script lang="ts">
    import type Schooling from "./schooling.svelte";
    import type Training from "./training.svelte";
    import Context from "../context/Context.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";
    import Input from "../../../components/input/Input.svelte";
    import Textarea from "../../../components/textarea/Textarea.svelte";

    interface Props {
        schooling: Schooling;
        training: Training;
    }

    let { schooling, training }: Props = $props();

    let areUtilsVisible = $state(false);

    let isContextOpened = $state(false);
</script>

<li
    class="training"
    class:periods-above-trainings={schooling.arePeriodsAboveTrainings}
    onmouseenter={() => (areUtilsVisible = true)}
    onmouseleave={() => (areUtilsVisible = false)}
>
    <UtilButton
        symbol="setting"
        onclick={() => (isContextOpened = true)}
        isVisible={areUtilsVisible}
        position="left"
        disabled={isContextOpened}
    />

    <UtilButton
        symbol="minus"
        onclick={() => schooling.removeTraining(training.id)}
        isVisible={areUtilsVisible}
    />

    <Context
        id={training.id}
        context="training"
        title={training.title}
        place={training.place}
        detail={training.detail}
        onchange={() => schooling.saveTrainingsToStorage()}
        opened={isContextOpened}
        onclose={() => (isContextOpened = false)}
    />

    <div class="period">
        <Input
            id="training-{training.id}-period"
            bind:value={training.period}
            maxlength={7}
            onblur={() => schooling.saveTrainingsToStorage()}
        />
    </div>

    <div class="content">
        <Textarea
            id="training-{training.id}-title"
            bind:value={training.title.value}
            font={training.title.font}
            textBolded={training.title.bolded}
            textColored={training.title.colored}
            onblur={() => schooling.saveTrainingsToStorage()}
        />

        {#if training.place.active}
            <Textarea
                id="training-{training.id}-place"
                bind:value={training.place.value}
                onblur={() => schooling.saveTrainingsToStorage()}
            />
        {/if}

        {#if training.detail.active}
            <Textarea
                id="training-{training.id}-detail"
                bind:value={training.detail.value}
                onblur={() => schooling.saveTrainingsToStorage()}
            />
        {/if}
    </div>
</li>

<style>
    .training {
        display: flex;
        gap: var(--gap-base);
        position: relative;

        &.periods-above-trainings {
            flex-direction: column;
            gap: var(--gap-sm);
        }
    }

    .content {
        display: flex;
        flex-direction: column;
        gap: var(--gap-sm);
        flex-grow: 1;
    }
</style>
