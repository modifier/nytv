<script>
    import { nytvStore } from './store.js';
    import { sortedChannels } from './channelUtils';
    import VideoTv from './VideoTv.svelte';
    import RainPlayer from './RainPlayer.svelte';

    $: selectedTv = sortedChannels[$nytvStore.selectedChannel];
</script>

<div class="tv">
    {#if $nytvStore.selectedChannel === null}
        {#key $nytvStore.rainStart}
            <RainPlayer start={$nytvStore.rainStart} />
        {/key}
    {:else if selectedTv.video}
        {#key selectedTv.video}
            <VideoTv {selectedTv} />
        {/key}
    {:else if selectedTv.url}
        <iframe src={selectedTv.url} title={selectedTv.title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>
    {:else}
        <div class="external" aria-live="polite">
            <h2>Внешний сайт</h2>
            <a href={selectedTv.source} target="_blank" rel="noopener noreferrer">
                Открыть «{selectedTv.title}» ↗
            </a>
        </div>
    {/if}
</div>

<style>
    .tv {
        height: 100%;
        background: black;
    }

    iframe {
        display: block;
        width: 100%;
        height: 100%;
        border: 0;
    }

    .external {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: white;
    }

    h2 {
        margin: 0 0 0.6em;
        font-size: clamp(24px, 4vw, 56px);
    }

    .external a {
        padding: 0.75em 1.25em;
        border-radius: 6px;
        color: #111;
        background: lightsteelblue;
    }

    .external a:hover {
        background: white;
        text-decoration: none;
    }
</style>
