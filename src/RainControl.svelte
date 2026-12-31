<script>
    import { onMount } from 'svelte';
    import { nytvStore } from './store.js';
    import { autoKey, movieTitle, watchNewYear } from './rain.js';
    import RainDialog from './RainDialog.svelte';

    let enabled = localStorage.getItem(autoKey) === 'true';
    let dialog;
    let stop;

    function updateSchedule() {
        if (stop) stop();
        stop = enabled ? watchNewYear(nytvStore.playRain) : null;
    }

    function setEnabled(value) {
        enabled = value;
        localStorage.setItem(autoKey, String(enabled));
        updateSchedule();
    }

    function syncSetting(event) {
        if (event.key !== autoKey) return;
        enabled = event.newValue === 'true';
        updateSchedule();
    }

    onMount(() => {
        updateSchedule();
        return () => { if (stop) stop(); };
    });
</script>

<svelte:window on:storage={syncSetting} />

<div class="rain" class:selected={$nytvStore.selectedChannel === null}>
    <input id="rain-auto" type="checkbox" checked={enabled} on:change={event => setEnabled(event.currentTarget.checked)} />
    <div class="title">
        <label for="rain-auto" title="Включить 31 декабря в 23:54 по времени устройства">{movieTitle}</label>&nbsp;<button
            type="button" class="help" aria-haspopup="dialog" aria-label="Как работает автозапуск?"
            title="Как работает автозапуск?" on:click={() => dialog.show()}>?</button>
    </div>
    <button type="button" on:click={() => nytvStore.playRain()}
            aria-label="Смотреть «{movieTitle}»" title="Смотреть сейчас"
            aria-pressed={$nytvStore.selectedChannel === null}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 12h16m-7-7 7 7-7 7"/>
        </svg>
    </button>
</div>
<RainDialog bind:this={dialog} onChoice={setEnabled} />

<style>
    .rain {
        display: flex;
        align-items: center;
        padding: 10px 6px 10px 10px;
        border-bottom: 1px solid #8885;
    }

    .title {
        flex: 1;
        margin-left: 6px;
        font-size: 14px;
        line-height: 1.4;
        font-weight: bold;
    }

    label {
        display: inline;
        cursor: pointer;
    }

    input, button {
        margin: 0;
        padding: 0;
        cursor: pointer;
    }

    button {
        display: grid;
        place-items: center;
        flex: 0 0 32px;
        height: 32px;
        color: inherit;
        background: transparent;
        border: 0;
        border-radius: 5px;
    }

    button:hover {
        background: #8884;
    }

    .help {
        display: inline-grid;
        vertical-align: middle;
        width: 18px;
        height: 18px;
        border: 1.5px solid currentColor;
        border-radius: 50%;
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
        opacity: 0.75;
        transition: background-color 150ms, color 150ms, opacity 150ms;
    }

    .help:hover, .help:focus-visible {
        opacity: 1;
        background: #235a94;
        border-color: #235a94;
        color: white;
    }

    button:focus-visible {
        outline: 2px solid currentColor;
    }

    .selected {
        background: lightsteelblue;
    }

    @media (prefers-color-scheme: dark) {
        .selected {
            background: steelblue;
        }
    }
</style>
