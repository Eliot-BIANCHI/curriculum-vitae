<script lang="ts">
    import HeaderSettings from "./HeaderSettings.svelte";
    import InformationSettings from "./InformationSettings.svelte";
    import SkillsSettings from "./SkillsSettings.svelte";
    import LanguagesSettings from "./LanguagesSettings.svelte";
    import LicensesSettings from "./LicensesSettings.svelte";
    import type Resume from "../../resume/resume.svelte";

    interface Props {
        resume: Resume;
    }

    let { resume }: Props = $props();
</script>

<div class="sidebar-settings">
    <HeaderSettings header={resume.header} />

    <InformationSettings information={resume.information} />

    <SkillsSettings knowledge={resume.knowledge} />

    <LanguagesSettings languages={resume.languages} />

    <LicensesSettings licenses={resume.licenses} />
</div>

<style>
    .sidebar-settings {
        background-color: var(--bg-tertiary);
        border-radius: var(--radius-sm);
        display: flex;
        flex-direction: column;
        gap: var(--gap-xl);
        padding: 15px;
        position: fixed;
        top: 10px;
        left: 300px;
        transition: background-color var(--transition);
    }

    @media print {
        .sidebar-settings {
            display: none;
        }
    }
</style>
