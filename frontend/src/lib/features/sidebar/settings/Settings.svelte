<script lang="ts">
    import HeaderSettings from "./HeaderSettings.svelte";
    import InformationSettings from "./InformationSettings.svelte";
    import SkillsSettings from "./SkillsSettings.svelte";
    import LanguagesSettings from "./LanguagesSettings.svelte";
    import LicensesSettings from "./LicensesSettings.svelte";
    import type { Sidebar } from "../tools";

    interface Props {
        sidebar: Sidebar;
    }

    let { sidebar }: Props = $props();
</script>

<div class="sidebar-settings">
    <HeaderSettings header={sidebar.header} />

    <InformationSettings information={sidebar.information} />

    <SkillsSettings skills={sidebar.skills} />

    <LanguagesSettings languages={sidebar.languages} />

    <LicensesSettings licenses={sidebar.licenses} />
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
        translate: -200%;
    }

    @media print {
        .sidebar-settings {
            display: none;
        }
    }
</style>
