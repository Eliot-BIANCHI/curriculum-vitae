<script lang="ts">
    import type Knowledge from "./knowledge.svelte";
    import type Skill from "./skill.svelte";
    import UtilButton from "../../../components/UtilButton.svelte";
    import Textarea from "../../../components/textarea/Textarea.svelte";

    interface Props {
        knowledge: Knowledge;
        groupId: number;
        skill: Skill;
    }

    let { knowledge, groupId, skill }: Props = $props();

    let isUtilVisible = $state(false);
</script>

<li
    class="skill"
    onmouseenter={() => (isUtilVisible = true)}
    onmouseleave={() => (isUtilVisible = false)}
>
    <UtilButton
        symbol="minus"
        onclick={() => knowledge.removeSkill(groupId, skill.id)}
        isVisible={isUtilVisible}
    />

    <Textarea
        id="group-{groupId}-skill-{skill.id}"
        bind:value={skill.value}
        onblur={() => knowledge.saveGroupsToStorage()}
    />
</li>

<style>
    .skill {
        position: relative;

        &::before {
            background-color: var(--text);
            border-radius: var(--radius-round);
            content: "";
            display: inline-block;
            height: 5px;
            position: absolute;
            top: 8px;
            left: -15px;
            transition: background-color var(--transition);
            width: 5px;
        }
    }
</style>
