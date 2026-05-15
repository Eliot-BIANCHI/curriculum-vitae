<script lang="ts">
    import type Career from "./career.svelte";
    import type Experience from "./experience.svelte";
    import Context from "../context/Context.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";
    import Input from "../../../components/input/Input.svelte";
    import Textarea from "../../../components/textarea/Textarea.svelte";

    interface Props {
        career: Career;
        experience: Experience;
    }

    let { career, experience }: Props = $props();

    let areUtilsVisible = $state(false);

    let isContextOpened = $state(false);
</script>

<li
    class="experience"
    class:periods-above-experiences={career.arePeriodsAboveExperiences}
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
        onclick={() => career.removeExperience(experience.id)}
        isVisible={areUtilsVisible}
    />

    <Context
        id={experience.id}
        context="experience"
        title={experience.title}
        place={experience.place}
        detail={experience.detail}
        onchange={() => career.saveExperiencesToStorage()}
        opened={isContextOpened}
        onclose={() => (isContextOpened = false)}
    />

    <div class="period-duration">
        <Input
            id="experience-{experience.id}-period"
            bind:value={experience.period}
            maxlength={4}
            onblur={() => career.saveExperiencesToStorage()}
        />

        <Input
            id="experience-{experience.id}-duration"
            bind:value={experience.duration}
            onblur={() => career.saveExperiencesToStorage()}
        />
    </div>

    <div class="content">
        <Textarea
            id="experience-{experience.id}-title"
            bind:value={experience.title.value}
            font={experience.title.font}
            textBolded={experience.title.bolded}
            textColored={experience.title.colored}
            onblur={() => career.saveExperiencesToStorage()}
        />

        {#if experience.place.active}
            <Textarea
                id="experience-{experience.id}-place"
                bind:value={experience.place.value}
                onblur={() => career.saveExperiencesToStorage()}
            />
        {/if}

        {#if experience.detail.active}
            <Textarea
                id="experience-{experience.id}-detail"
                bind:value={experience.detail.value}
                onblur={() => career.saveExperiencesToStorage()}
            />
        {/if}
    </div>
</li>

<style>
    .experience {
        display: flex;
        gap: var(--gap-base);
        position: relative;

        &.periods-above-experiences {
            flex-direction: column;
            gap: var(--gap-sm);

            & .period-duration {
                flex-direction: row;
            }
        }
    }

    .period-duration {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
    }

    .content {
        display: flex;
        flex-direction: column;
        gap: var(--gap-sm);
        flex-grow: 1;
    }
</style>
