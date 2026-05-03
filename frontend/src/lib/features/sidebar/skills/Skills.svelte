<script lang="ts">
    import Skills from "./skills.svelte";
    import Group from "./Group.svelte";

    interface Props {
        skills: Skills;
    }

    let { skills }: Props = $props();
</script>

<article class="skills-container">
    <h4
        class="item-title"
        contenteditable="true"
        bind:textContent={skills.title}
        onblur={() => skills.saveTitleToStorage()}
    >
        {skills.title}
    </h4>
    <button onclick={() => skills.addGroup()} class="add-group">+</button>
    <ul class="groups">
        {#each skills.groups as group (group.id)}
            <Group {skills} {group} />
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

    .add-group {
        background-color: var(--green-1);
        border: none;
        border-radius: 5px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 20px;
        outline: 2px solid transparent;
        outline-offset: var(--offset-sm);
        position: absolute;
        top: 0;
        right: 10px;
        transition: background-color var(--transition);
        width: 20px;

        &:hover {
            background-color: var(--green-2);
        }

        &:focus-visible {
            outline-color: var(--app-color);
        }
    }

    @media print {
        .add-group {
            display: none;
        }
    }
</style>
