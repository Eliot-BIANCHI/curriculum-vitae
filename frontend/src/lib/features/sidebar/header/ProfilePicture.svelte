<script lang="ts">
    import noProfilePicture from "../../../../assets/no-profile-picture.svg";
    import Icon from "../../../components/Icon.svelte";
    import type Header from "./header.svelte";
    import { onMount, onDestroy } from "svelte";

    let imageUrl: string | null = $state(null);

    interface Props {
        header: Header;
    }

    let { header }: Props = $props();

    const DB_NAME = "profilePicturesDB";
    const STORE_NAME = "profilePictures";
    const IMAGE_KEY = "saved-profile-pictures";

    const dbPromise = openDB();

    function openDB(): Promise<IDBDatabase> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);

            request.onupgradeneeded = () => {
                const db = request.result;

                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME);
                }
            };

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function saveImage(file: Blob): Promise<void> {
        const db = await dbPromise;

        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");

            tx.objectStore(STORE_NAME).put(file, IMAGE_KEY);

            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async function loadImage(): Promise<Blob | null> {
        const db = await dbPromise;

        return new Promise((resolve, reject) => {
            const request = db
                .transaction(STORE_NAME, "readonly")
                .objectStore(STORE_NAME)
                .get(IMAGE_KEY);

            request.onsuccess = () => resolve(request.result ?? null);
            request.onerror = () => reject(request.error);
        });
    }

    async function loadFile(event: Event): Promise<void> {
        const input = event.target as HTMLInputElement;

        const file = input.files?.[0];

        if (!file || !file.type.startsWith("image/")) {
            return;
        }

        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        }

        imageUrl = URL.createObjectURL(file);

        await saveImage(file);
    }

    async function deleteImage(): Promise<void> {
        const db = await dbPromise;

        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");

            tx.objectStore(STORE_NAME).delete(IMAGE_KEY);

            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });

        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        }

        imageUrl = null;
    }

    onMount(async () => {
        try {
            const saved = await loadImage();

            if (saved) {
                imageUrl = URL.createObjectURL(saved);
            }
        } catch (error) {
            console.error(error);
        }
    });

    onDestroy(() => {
        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        }
    });
</script>

{#if header.profilePicture.active}
    <div class="profile-picture-container">
        <img
            class="profile-picture"
            style="border-radius: {header.profilePicture.radius}px;"
            src={imageUrl === null ? noProfilePicture : imageUrl}
            alt="Profile"
        />

        {#if imageUrl !== null}
            <button class="delete-profile-picture" onclick={deleteImage}>
                <Icon name="cross" />
            </button>
        {/if}

        <input
            type="file"
            id="load-profile-picture"
            accept="image/*"
            onchange={loadFile}
        />

        <label for="load-profile-picture">
            <Icon name="import" />
        </label>
    </div>
{/if}

<style>
    .profile-picture-container {
        align-self: center;
        position: relative;

        & label[for="load-profile-picture"] {
            background-color: var(--bg-primary);
            border-radius: var(--radius-round);
            cursor: pointer;
            opacity: 0;
            outline: 2px solid transparent;
            outline-offset: var(--offset-sm);
            padding: 7px;
            position: absolute;
            top: 50%;
            left: 50%;
            translate: -50% -50%;
            transition:
                background-color var(--transition),
                opacity var(--transition);

            &:hover {
                background-color: var(--bg-tertiary);
            }
        }

        & input#load-profile-picture {
            position: absolute;
            top: -9999px;
            left: -9999px;
        }

        & input:focus-visible + label[for="load-profile-picture"] {
            opacity: 1;
            outline-color: var(--app-color);
        }

        &:hover
            :is(label[for="load-profile-picture"], .delete-profile-picture) {
            opacity: 1;
        }

        & .delete-profile-picture {
            aspect-ratio: 1 / 1;
            background-color: var(--red-1);
            border: none;
            border-radius: var(--radius-round);
            cursor: pointer;
            opacity: 0;
            outline: 2px solid transparent;
            outline-offset: var(--offset-sm);
            position: absolute;
            top: 10px;
            right: 10px;
            transition:
                background-color var(--transition),
                opacity var(--transition);

            &:hover {
                background-color: var(--red-2);
            }

            &:focus-visible {
                opacity: 1;
                outline-color: var(--app-color);
            }
        }
    }

    .profile-picture {
        aspect-ratio: 1 / 1;
        background-color: var(--bg-secondary);
        display: block;
        height: 150px;
        transition:
            background-color var(--transition),
            border-radius var(--transition);
        width: 150px;
    }
</style>
