<script lang="ts">
    import Knowledge from "./knowledge.svelte";
    import Group from "./Group.svelte";
    import SidebarItem from "../../../components/input/SidebarItem.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";

    interface Props {
        knowledge: Knowledge;
    }

    let { knowledge }: Props = $props();

    let isUtilVisible = $state(false);
</script>

<article
    class="skills-container"
    onmouseenter={() => (isUtilVisible = true)}
    onmouseleave={() => (isUtilVisible = false)}
>
    <SidebarItem
        id="skills-title"
        bind:value={knowledge.title}
        onblur={() => knowledge.saveTitleToStorage()}
    />

    <UtilButton
        symbol="plus"
        onclick={() => knowledge.addGroup()}
        isVisible={isUtilVisible}
    />

    <ul class="groups">
        {#each knowledge.groups as group (group.id)}
            <Group {knowledge} {group} />
        {/each}
    </ul>
</article>

<style>
    .skills-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .groups {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }
</style>
