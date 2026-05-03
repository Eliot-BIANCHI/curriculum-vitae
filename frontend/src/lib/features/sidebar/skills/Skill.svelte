<script lang="ts">
    import type Skills from "./skills.svelte";
    import type Skill from "./skill.svelte";

    interface Props {
        skills: Skills;
        groupId: number;
        skill: Skill;
    }

    let { skills, groupId, skill }: Props = $props();
</script>

<li class="skill">
    <button
        onclick={() => skills.removeSkill(groupId, skill.id)}
        class="remove-skill"
    >
        -
    </button>
    <span
        contenteditable="true"
        bind:innerText={skill.value}
        onblur={() => skills.saveGroupsToStorage()}
    >
        {skill.value}
    </span>
</li>

<style>
    .skill {
        line-height: 1.25;
        position: relative;

        & .remove-skill {
            background-color: var(--red-1);
            border: none;
            border-radius: 5px;
            cursor: pointer;
            height: 20px;
            opacity: 0;
            outline: 2px solid transparent;
            outline-offset: var(--offset-sm);
            position: absolute;
            right: 10px;
            transition:
                background-color var(--transition),
                opacity var(--transition);
            width: 20px;

            &:hover {
                background-color: var(--red-2);
            }

            &:focus-visible {
                opacity: 1;
                outline-color: var(--app-color);
            }
        }

        &:hover .remove-skill {
            opacity: 1;
        }

        &::before {
            background-color: var(--text);
            border-radius: var(--radius-round);
            content: "";
            display: inline-block;
            height: 5px;
            position: absolute;
            top: 5px;
            left: -15px;
            transition: background-color var(--transition);
            width: 5px;
        }

        & > span {
            display: inline-block;
            white-space: pre-line;
        }
    }

    @media print {
        .remove-skill {
            display: none;
        }
    }
</style>
