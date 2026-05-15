<script lang="ts">
    import Textarea from "../../../components/textarea/Textarea.svelte";
    import type Heading from "./heading.svelte";

    interface Props {
        heading: Heading;
    }

    let { heading }: Props = $props();
</script>

<section class="heading">
    <Textarea
        id="main-heading"
        bind:value={heading.title}
        font="xxl"
        textAligned
        onblur={() => heading.updateTitle()}
    />

    {#if heading.subTitle.active}
        <Textarea
            id="sub-heading"
            bind:value={heading.subTitle.value}
            font="sm"
            textAligned
            onblur={() => heading.updateSubTitle()}
        />
    {/if}
</section>

<style>
    .heading {
        display: flex;
        flex-direction: column;
        gap: var(--gap-sm);
    }
</style>
