<script lang="ts">
    import Training from "./Training.svelte";
    import type Schooling from "./schooling.svelte";
    import ContentItem from "../../../components/input/ContentItem.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";

    interface Props {
        schooling: Schooling;
    }

    let { schooling }: Props = $props();

    let isUtilVisible = $state(false);
</script>

<section
    aria-label="schooling-container"
    class="schooling-container"
    onmouseenter={() => (isUtilVisible = true)}
    onmouseleave={() => (isUtilVisible = false)}
>
    <ContentItem
        id="schooling-title"
        bind:value={schooling.title}
        onblur={() => schooling.saveTitleToStorage()}
    />

    <UtilButton
        symbol="plus"
        onclick={() => schooling.addTraining()}
        isVisible={isUtilVisible}
    />

    <ul class="trainings">
        {#each schooling.trainings as training (training.id)}
            <Training {schooling} {training} />
        {/each}
    </ul>
</section>

<style>
    .schooling-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        position: relative;
    }

    .trainings {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
