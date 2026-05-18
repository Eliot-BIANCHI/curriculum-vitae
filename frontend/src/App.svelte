<script lang="ts">
    import Resume from "./lib/features/resume/resume.svelte";

    import Sidebar from "./lib/features/sidebar/Sidebar.svelte";
    import Content from "./lib/features/content/Content.svelte";

    import Board from "./lib/features/resume/board/Board.svelte";

    const resume = new Resume();
    resume.load();
    resume.onMount();
</script>

<Sidebar {resume} />

<div class="middle-bar"></div>

<Content {resume} />

<Board {resume} />

<style>
    .middle-bar {
        background-color: var(--app-color);
        border-radius: var(--radius-lg);
        margin-block: 20px;
        transition: background-color var(--transition);
        width: 2px;
    }
</style>
