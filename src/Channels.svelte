<script>
    import Channel from './Channel.svelte';

    export let channels;
</script>

{#each channels as channel}
    <Channel {channel} />
{/each}
