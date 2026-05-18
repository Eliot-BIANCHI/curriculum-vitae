<script lang="ts">
    import type { ResumeId } from "../resume.svelte";

    interface Props {
        currentId: ResumeId;
        onchange: (resumeId: ResumeId) => void;
    }

    let { currentId, onchange }: Props = $props();

    const RESUMES_IDS: ResumeId[] = [1, 2, 3];
</script>

<div class="change-resume">
    <h3 class="title">Changer CV</h3>

    <div class="resumes">
        {#each RESUMES_IDS as resumeId}
            <button
                class="resume-btn"
                disabled={currentId === resumeId}
                onclick={() => onchange(resumeId)}
            >
                CV {resumeId}
            </button>
        {/each}
    </div>
</div>

<style>
    .change-resume {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
    }

    .title {
        color: var(--text);
        font-size: var(--font-md);
        margin-block: 0;
        transition: color var(--transition);
    }

    .resumes {
        display: flex;
        flex-direction: column;
        gap: var(--gap-sm);
    }

    .resume-btn {
        background-color: var(--bg-primary);
        border: none;
        border-radius: var(--radius-md);
        color: var(--text);
        cursor: pointer;
        font-size: var(--font-md);
        outline: 2px solid transparent;
        outline-offset: var(--offset-md);
        padding: 8px;
        transition:
            background-color var(--transition),
            color var(--transition);

        &:disabled {
            background-color: var(--app-color);
            cursor: not-allowed;
        }

        &:hover:not(:disabled) {
            background-color: var(--bg-secondary);
        }

        &:focus-visible {
            outline-color: var(--text);
        }
    }
</style>
