<script lang="ts">
    import type Header from "./header.svelte";
    import ProfilePicture from "./ProfilePicture.svelte";

    interface Props {
        header: Header;
    }

    let { header }: Props = $props();
</script>

<div class="header">
    <ProfilePicture {header} />

    {#if header.fullName.active}
        <h3
            class="full-name"
            contenteditable="true"
            bind:textContent={header.fullName.value}
            onblur={() => header.updateFullName()}
        ></h3>
    {/if}

    {#if header.age.active}
        <span
            class="age"
            contenteditable="true"
            bind:textContent={header.age.value}
            onblur={() => header.updateAge()}
        ></span>
    {/if}
</div>

<style>
    .header {
        display: flex;
        align-items: center;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .full-name {
        font-weight: 500;
        margin-block: 0;
    }
</style>
