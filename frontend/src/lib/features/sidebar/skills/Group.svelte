<script lang="ts">
    import type Skills from "./skills.svelte";
    import type Group from "./group.svelte";
    import Skill from "./Skill.svelte";

    interface Props {
        skills: Skills;
        group: Group;
    }

    let { skills, group }: Props = $props();
</script>

<li class="group">
    <button onclick={() => skills.removeGroup(group.id)} class="remove-group">
        -
    </button>
    <button onclick={() => skills.addSkill(group.id)} class="add-skill">
        +
    </button>
    <h4
        class="title"
        contenteditable="true"
        bind:innerText={group.title}
        onblur={() => skills.saveGroupsToStorage()}
    >
        {group.title}
    </h4>
    <ul class="skills">
        {#each group.skills as skill (skill.id)}
            <Skill {skills} {skill} groupId={group.id} />
        {/each}
    </ul>
</li>

<style>
    .group {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;

        & .title {
            font-weight: 500;
            margin-block: 0;
        }

        & .remove-group {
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

        &:hover :is(.remove-group, .add-skill) {
            opacity: 1;
        }
    }

    .skills {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        list-style: none;
        margin-block: 0;
        padding-left: 15px;
    }

    .add-skill {
        background-color: var(--green-1);
        border: none;
        border-radius: 5px;
        cursor: pointer;
        height: 20px;
        opacity: 0;
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        position: absolute;
        right: 50px;
        transition:
            background-color var(--transition),
            opacity var(--transition);
        width: 20px;

        &:hover {
            background-color: var(--green-2);
        }

        &:focus-visible {
            opacity: 1;
            outline-color: var(--app-color);
        }
    }

    @media print {
        .remove-group,
        .add-skill {
            display: none;
        }
    }
</style>
