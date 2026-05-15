<script lang="ts">
    import SettingsSection from "../../../components/SettingsSection.svelte";
    import Header from "../header/header.svelte";
    import Toggle from "../../../components/Toggle.svelte";

    interface Props {
        header: Header;
    }

    let { header }: Props = $props();
</script>

<SettingsSection
    title="Profil"
    isVisible={header.isVisible}
    onclick={() => header.updateIsVisible()}
>
    <div class="update-profile-picture-radius">
        <div class="current-radius">
            <span class="number">{header.profilePicture.radius}</span>
            <span class="symbol">rd</span>
        </div>
        <div class="radiuses">
            {#each { length: 8 }, decimal}
                {@const currentRadius = header.profilePicture.radius}
                {@const radius = (decimal + 1) * 10}
                <button
                    class="radius"
                    class:active={currentRadius >= radius}
                    aria-label="radius"
                    onclick={() => {
                        header.profilePicture.radius =
                            currentRadius < radius ? radius : radius - 10;
                        header.updateProfilePicture();
                    }}
                ></button>
            {/each}
        </div>
    </div>

    <ul class="settings">
        <li class="setting">
            <Toggle
                id="profile-picture"
                label="Photo de profil"
                bind:checked={header.profilePicture.active}
                onchange={() => header.updateProfilePicture()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="full-name"
                label="Nom et prénom"
                bind:checked={header.fullName.active}
                onchange={() => header.updateFullName()}
            />
        </li>
        <li class="setting">
            <Toggle
                id="age"
                label="Age"
                bind:checked={header.age.active}
                onchange={() => header.updateAge()}
            />
        </li>
    </ul>
</SettingsSection>

<style>
    .settings {
        display: flex;
        flex-direction: column;
        gap: var(--gap-md);
        list-style: none;
        margin-block: 0;
        padding-left: 0;
    }

    .radiuses {
        display: flex;

        & > .radius {
            background-color: var(--bg-secondary);
            border: none;
            cursor: pointer;
            flex-grow: 1;
            height: 30px;
            outline: 2px solid transparent;
            outline-offset: var(--offset-sm);
            transition:
                background-color var(--transition),
                border-left var(--transition);

            &:not(:first-child) {
                border-left: 1px solid var(--text);
            }

            &:hover {
                background-color: var(--bg-primary);
            }

            &:focus-visible {
                outline-color: var(--text);
                z-index: 1;
            }

            &:has(~ button:hover):not(.active) {
                background-color: var(--bg-primary);
            }

            &.active {
                background-color: var(--green-1);

                &:hover,
                &:hover ~ button.active {
                    background-color: var(--green-2);
                }
            }
        }
    }

    .current-radius {
        color: var(--text);
        text-align: center;
        transition: color var(--transition);

        & > .number {
            font-size: var(--font-lg);
        }

        & > .symbol {
            font-size: var(--font-md);
        }
    }
</style>
