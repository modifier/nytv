<script context="module">
    let api;
    function loadYouTube() {
        if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
        if (!api) {
            api = new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = 'https://www.youtube.com/iframe_api';
                window.onYouTubeIframeAPIReady = () => resolve(window.YT);
                script.onerror = () => {
                    api = null;
                    reject(new Error('YouTube API unavailable'));
                };
                document.head.appendChild(script);
            });
        }
        return api;
    }
</script>

<script>
    import { onMount } from 'svelte';
    import { movieId, movieTitle, moviePosition, createMovieSync } from './rain.js';

    export let start;
    let container;
    let failed = false;
    let slow = false;
    let position = moviePosition(start);

    onMount(() => {
        let player;
        let disposed = false;
        let ready = false;
        const correctPosition = createMovieSync(start);
        // При медленном соединении предлагаем ссылку, но продолжаем ждать плеер.
        const timeout = setTimeout(() => { slow = true; }, 15000);

        function fallback() {
            if (disposed || failed) return;
            failed = true;
            clearTimeout(timeout);
            if (player) player.destroy();
            player = null;
        }

        function sync() {
            if (start === null) return;
            if (failed || slow) position = moviePosition(start);
            else if (ready && !disposed) correctPosition(player);
        }

        loadYouTube().then(YT => {
            if (disposed || failed) return;
            player = new YT.Player(container.appendChild(document.createElement('div')), {
                videoId: movieId,
                width: '100%',
                height: '100%',
                playerVars: {
                    playsinline: 1,
                    origin: window.location.origin,
                    start: Math.floor(moviePosition(start))
                },
                events: {
                    onReady: ({ target }) => {
                        if (disposed || failed) return;
                        clearTimeout(timeout);
                        slow = false;
                        ready = true;
                        target.getIframe().title = movieTitle;
                        if (start !== null) target.seekTo(moviePosition(start), true);
                        target.playVideo();
                    },
                    onAutoplayBlocked: ({ target }) => {
                        if (start !== null && !target.isMuted()) {
                            target.mute();
                            target.playVideo();
                        }
                    },
                    onStateChange: sync,
                    onError: fallback
                }
            });
        }).catch(fallback);

        const interval = start === null ? null : setInterval(sync, 500);
        return () => {
            disposed = true;
            clearTimeout(timeout);
            clearInterval(interval);
            if (player) player.destroy();
        };
    });
</script>

{#if failed || slow}
    <div class="fallback">
        <h2>{movieTitle}</h2>
        <a href="https://www.youtube.com/watch?v={movieId}&t={Math.floor(position)}s"
           target="_blank" rel="noopener noreferrer">Открыть на YouTube ↗</a>
    </div>
{/if}
<div class="player" hidden={failed || slow} bind:this={container}></div>

<style>
    .player, .fallback {
        height: 100%;
    }

    .player :global(iframe) {
        display: block;
        border: 0;
    }

    .fallback {
        display: grid;
        place-content: center;
        justify-items: center;
        text-align: center;
        color: white;
    }

    a {
        padding: 0.75em 1.25em;
        border-radius: 6px;
        color: #111;
        background: lightsteelblue;
    }
</style>
