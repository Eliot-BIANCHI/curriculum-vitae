<script lang="ts">
    import HeaderSettings from "./HeaderSettings.svelte";
    import InformationSettings from "./InformationSettings.svelte";
    import SkillsSettings from "./SkillsSettings.svelte";
    import LanguagesSettings from "./LanguagesSettings.svelte";
    import LicensesSettings from "./LicensesSettings.svelte";
    import type { Sidebar } from "../../utils";

    interface Props {
        sidebar: Sidebar;
    }

    let { sidebar }: Props = $props();
</script>

<div class="sidebar-settings">
    <HeaderSettings header={sidebar.header} />

    <InformationSettings information={sidebar.information} />

    <SkillsSettings knowledge={sidebar.knowledge} />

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
        left: 300px;
        transition: background-color var(--transition);
    }

    @media print {
        .sidebar-settings {
            display: none;
        }
    }
</style>
