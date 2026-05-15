<script lang="ts">
    import type Career from "./career.svelte";
    import Experience from "./Experience.svelte";
    import ContentItem from "../../../components/input/ContentItem.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";

    interface Props {
        career: Career;
    }

    let { career }: Props = $props();

    let isUtilVisible = $state(false);
</script>

<section
    aria-label="career-container"
    class="career-container"
    onmouseenter={() => (isUtilVisible = true)}
    onmouseleave={() => (isUtilVisible = false)}
>
    <ContentItem
        id="career-title"
        bind:value={career.title}
        onblur={() => career.saveTitleToStorage()}
    />

    <UtilButton
        symbol="plus"
        onclick={() => career.addExperience()}
        isVisible={isUtilVisible}
    />

    <ul class="experiences">
        {#each career.experiences as experience (experience.id)}
            <Experience {career} {experience} />
        {/each}
    </ul>
</section>

<style>
    .career-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        position: relative;
    }

    .experiences {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
