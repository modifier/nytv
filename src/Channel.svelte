<script>
    import { nytvStore } from './store.js';
    import {onMount} from 'svelte';
    import {getCountryName} from './countryNames';

    export let channel;

    let channelElement;

    let flagClass;

    let countryName;

    onMount(() => {
        return nytvStore.subscribe(state => {
            if (state.needToScrollIntoView && state.selectedChannel === channel.id) {
                channelElement && channelElement.scrollIntoView({ block: 'nearest' });
                nytvStore.resetScrollIntoView();
            }
        });
    });

    function selectChannel() {
        nytvStore.setChannel(channel.id);
    }

    $: flagClass = 'channel__lang em em-flag-' + channel.countryCode;
    countryName = getCountryName(channel.countryCode);
</script>

<div class="channel"
     class:channel--selected={$nytvStore.selectedChannel === channel.id}
     bind:this={channelElement}>
    <div class="channel__title">
        <button type="button" class="channel__name" on:click={selectChannel}
                aria-pressed={$nytvStore.selectedChannel === channel.id}>{channel.title}</button>
        {#if channel.external}
            <a class="channel__link" href={channel.source} target="_blank" rel="noopener noreferrer"
               title="Открыть в новой вкладке" aria-label="{channel.title} — открыть в новой вкладке">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M14 3h7v7M21 3 10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>
                </svg>
            </a>
        {/if}
        <span class="channel__lang">({channel.lang})</span>
    </div>
    <div class="channel__country">
        <i class={flagClass}></i> { countryName }
    </div>
    {#if channel.start}
        <small>{channel.start} UTC</small>
    {/if}
</div>

<style>
    .channel {
        position: relative;
        padding: 0.3em 1em 0.4em;
        cursor: pointer;
    }

    .channel:not(:last-child) {
        margin-bottom: 0.2em;
    }

    .channel:hover {
        background: #f4f4f4;
        transition: background-color 0.2s;
    }

    @media (prefers-color-scheme: dark) {
        .channel:hover {
            background: #333333;
        }
    }

    .channel__title {
        padding: 0 0 0.2em 0;
        font-size: 11px;
    }

    button.channel__name {
        color: inherit;
        font-size: 15px;
        font-weight: bold;
        padding: 0;
        margin: 0;
        border: 0;
        background: transparent;
        text-align: left;
    }

    .channel__name::after {
        content: '';
        position: absolute;
        inset: 0;
        cursor: pointer;
    }

    .channel__name:focus-visible::after {
        outline: 2px solid currentColor;
        outline-offset: -2px;
    }

    .channel__link {
        position: relative;
        display: inline-flex;
        vertical-align: middle;
        color: inherit;
        padding: 4px;
        margin: -4px 0;
        border-radius: 4px;
    }

    .channel__link:hover {
        background: rgba(128, 128, 128, 0.25);
    }

    .channel--selected,
    .channel--selected:hover {
        background-color: lightsteelblue;
        cursor: default;
        transition: background-color 0.2s;
    }

    @media (prefers-color-scheme: dark) {
        .channel--selected,
        .channel--selected:hover {
            background-color: steelblue;
        }
    }
</style>
