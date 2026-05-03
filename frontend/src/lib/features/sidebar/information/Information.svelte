<script lang="ts">
    import type Information from "./information.svelte";

    interface Props {
        information: Information;
    }

    let { information }: Props = $props();
</script>

<article class="information-container">
    <h4
        class="item-title"
        contenteditable="true"
        bind:textContent={information.title}
        onblur={() => information.saveTitleToStorage()}
    >
        {information.title}
    </h4>
    <address class="information">
        {#if information.email.active}
            <a
                class="email"
                href="mailto:{information.email.value}"
                title="email"
                contenteditable="true"
                bind:textContent={information.email.value}
                onblur={() => information.updateEmail()}
            ></a>
        {/if}
        {#if information.phone.active}
            <a
                class="phone"
                href="tel:{information.phone.value}"
                title="phone"
                contenteditable="true"
                bind:textContent={information.phone.value}
                onblur={() => information.updatePhone()}
            ></a>
        {/if}
        {#if information.city.active}
            <span
                class="city"
                contenteditable="true"
                bind:textContent={information.city.value}
                onblur={() => information.updateCity()}
            ></span>
        {/if}
    </address>
</article>

<style>
    .information-container {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        position: relative;
    }

    .information {
        display: flex;
        flex-direction: column;
        gap: var(--gap-base);
        font-style: normal;
    }

    .email,
    .phone {
        border-radius: var(--radius-sm);
        color: var(--text);
        text-decoration: none;
    }
</style>
