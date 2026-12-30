<script>
    import { nytvStore } from './store.js';
    import { sortedChannels } from './channelUtils';
    import VideoTv from './VideoTv.svelte';

    $: selectedTv = sortedChannels[$nytvStore.selectedChannel];
</script>

<div class="tv">
    {#if selectedTv.video}
        {#key selectedTv.video}
            <VideoTv {selectedTv} />
        {/key}
    {:else if selectedTv.url}
        <iframe src={selectedTv.url} title={selectedTv.title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>
    {/if}
    <div class="source" class:external={!selectedTv.video && !selectedTv.url}>
        <a href={selectedTv.source} target="_blank" rel="noopener noreferrer">
            {selectedTv.title} · Открыть на сайте ↗
        </a>
    </div>
</div>

<style>
    .tv {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: black;
    }

    iframe, .tv :global(.tv-video) {
        width: 100%;
        flex: 1;
        min-height: 0;
        border: 0;
    }

    .source {
        padding: 0.6em;
        text-align: center;
        font-size: 14px;
    }

    .external {
        margin: auto;
        font-size: 18px;
    }

    a {
        color: lightsteelblue;
    }
</style>
