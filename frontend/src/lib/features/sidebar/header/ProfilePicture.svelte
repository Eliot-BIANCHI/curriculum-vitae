<script lang="ts">
    import Header from "./header.svelte";
    import download from "../../../../assets/icons/download.svg";
    import cross from "../../../../assets/icons/cross.svg";
    import noProfilePicture from "../../../../assets/no-profile-picture.svg";

    interface Props {
        header: Header;
    }

    let { header }: Props = $props();

    let imageUrl: string | null = $state(null);

    let db: IDBDatabase;

    const DB_NAME = "profilePicturesDB";
    const STORE_NAME = "profilePictures";
    const IMAGE_KEY = "saved-profile-pictures";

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

    function saveImage(file: Blob): Promise<void> {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);

            store.put(file, IMAGE_KEY);

            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    function loadImage(): Promise<Blob | null> {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);

            const request = store.get(IMAGE_KEY);

            request.onsuccess = () => resolve(request.result ?? null);
            request.onerror = () => reject(request.error);
        });
    }

    async function loadFile(event: Event): Promise<void> {
        const input = event.target as HTMLInputElement | null;
        if (input === null) return;

        const files = input.files;
        if (files === null) return;

        const file = files[0];

        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
            imageUrl = null;
        }

        if (file && file.type.startsWith("image/")) {
            imageUrl = URL.createObjectURL(file);
            await saveImage(file);
        }
    }

    function deleteImage(): Promise<void> {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);

            store.delete(IMAGE_KEY);

            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);

            imageUrl = null;
        });
    }

    (async () => {
        db = await openDB();

        const saved = await loadImage();
        if (saved) {
            imageUrl = URL.createObjectURL(saved);
        }
    })();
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
                <img src={cross} alt="Delete profile" />
            </button>
        {/if}

        <input
            type="file"
            id="load-profile-picture"
            accept="image/*"
            onchange={loadFile}
        />

        <label for="load-profile-picture">
            <img src={download} alt="Load profile" />
        </label>
    </div>
{/if}

<style>
    .profile-picture-container {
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

            & img {
                display: block;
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

            & img {
                display: block;
            }
        }
    }

    .profile-picture {
        aspect-ratio: 1 / 1;
        background-color: var(--bg-secondary);
        display: block;
        height: 150px;
        width: 150px;
    }
</style>
