<script lang="ts">
    import HeadingSettings from "./HeadingSettings.svelte";
    import SchoolingSettings from "./SchoolingSettings.svelte";
    import CareerSettings from "./CareerSettings.svelte";
    import type { Content } from "../../utils";

    interface Props {
        content: Content;
    }

    let { content }: Props = $props();
</script>

<div class="content-settings">
    <HeadingSettings heading={content.heading} />

    <SchoolingSettings schooling={content.schooling} />

    <CareerSettings career={content.career} />
</div>

<style>
    .content-settings {
        background-color: var(--bg-tertiary);
        border-radius: var(--radius-sm);
        display: flex;
        flex-direction: column;
        gap: var(--gap-xl);
        padding: 15px;
        position: fixed;
        top: 10px;
        left: 75px;
        transition: background-color var(--transition);
    }

    @media print {
        .content-settings {
            display: none;
        }
    }
</style>
