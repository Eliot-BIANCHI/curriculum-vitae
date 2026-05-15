<script lang="ts">
    import type Knowledge from "./knowledge.svelte";
    import type Group from "./group.svelte";
    import Skill from "./Skill.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";
    import Input from "../../../components/input/Input.svelte";

    interface Props {
        knowledge: Knowledge;
        group: Group;
    }

    let { knowledge, group }: Props = $props();

    let areUtilsVisible = $state(false);
</script>

<li
    class="group"
    onmouseenter={() => (areUtilsVisible = true)}
    onmouseleave={() => (areUtilsVisible = false)}
>
    <UtilButton
        symbol="minus"
        onclick={() => knowledge.removeGroup(group.id)}
        isVisible={areUtilsVisible}
        position="left"
    />

    <UtilButton
        symbol="plus"
        onclick={() => knowledge.addSkill(group.id)}
        isVisible={areUtilsVisible}
    />

    <Input
        id="group-{group.id}-title"
        bind:value={group.title}
        onblur={() => knowledge.saveGroupsToStorage()}
    />

    <ul class="skills">
        {#each group.skills as skill (skill.id)}
            <Skill {knowledge} {skill} groupId={group.id} />
        {/each}
    </ul>
</li>

<style>
    .group {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .skills {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        list-style: none;
        margin-block: 0;
        padding-left: 15px;
    }
</style>
