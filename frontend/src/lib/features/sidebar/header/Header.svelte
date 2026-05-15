<script lang="ts">
    import type Header from "./header.svelte";
    import Input from "../../../components/input/Input.svelte";
    import ProfilePicture from "./ProfilePicture.svelte";

    interface Props {
        header: Header;
    }

    let { header }: Props = $props();
</script>

<div class="header">
    <ProfilePicture {header} />

    {#if header.fullName.active}
        <Input
            id="full-name"
            bind:value={header.fullName.value}
            textAligned
            onblur={() => header.updateFullName()}
        />
    {/if}

    {#if header.age.active}
        <Input
            id="age"
            bind:value={header.age.value}
            textAligned
            onblur={() => header.updateAge()}
        />
    {/if}
</div>

<style>
    .header {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }
</style>
