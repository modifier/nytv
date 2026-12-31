<script>
    export let onChoice;

    let dialog;

    export function show() {
        dialog.showModal();
    }

    function choose(enabled) {
        onChoice(enabled);
        dialog.close();
    }
</script>

<dialog bind:this={dialog} aria-labelledby="rain-message" lang="ru"
        on:click|self={() => dialog.close()} on:keydown|stopPropagation>
    <div class="content">
        <button type="button" class="close" aria-label="Закрыть" on:click={() => dialog.close()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18"/>
            </svg>
        </button>
        <h2 id="rain-message">Ровно в полночь 2027 года робот из мультфильма поздравит вас с новым годом.</h2>
        <img src="/rain-2027.png" width="1016" height="1280"
             alt="Публикация о новогоднем поздравлении и кадр из мультфильма «Будет ласковый дождь»" />
        <div class="actions">
            <button type="button" class="yes" on:click={() => choose(true)}>да, хочу</button>
            <button type="button" on:click={() => choose(false)}>нет, не надо</button>
        </div>
    </div>
</dialog>

<style>
    dialog {
        width: min(500px, calc(100% - 24px));
        max-width: none;
        max-height: calc(100% - 24px);
        border: 0;
        padding: 0;
        border-radius: 16px;
        background: white;
        color: #172331;
        box-shadow: 0 16px 70px #0005;
    }

    dialog::backdrop {
        background: rgba(5, 12, 21, 0.68);
    }

    .content {
        padding: 24px;
        text-align: center;
    }

    h2 {
        font-size: clamp(17px, 3vh, 21px);
        line-height: 1.3;
        margin: 0 18px 16px;
        text-wrap: balance;
    }

    img {
        display: block;
        margin: 0 auto;
        width: auto;
        height: auto;
        max-width: 100%;
        max-height: clamp(230px, calc(100vh - 260px), 540px);
        border-radius: 10px;
    }

    .actions {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-top: 20px;
    }

    button {
        margin: 0;
        padding: 12px 16px;
        border: 0;
        border-radius: 9px;
        background: #e9eef4;
        color: #223446;
        cursor: pointer;
        font-size: 15px;
        font-weight: 600;
    }

    .actions button {
        flex: 1;
        max-width: 185px;
    }

    .yes {
        background: #235a94;
        color: white;
    }

    .close {
        position: absolute;
        top: 8px;
        right: 8px;
        display: grid;
        place-items: center;
        padding: 7px;
        color: inherit;
        background: transparent;
        border-radius: 50%;
    }

    button:hover {
        filter: brightness(0.92);
    }

    .close:hover {
        background: #8883;
    }

    button:focus-visible {
        outline: 2px solid #498cd3;
        outline-offset: 2px;
    }

    @media (prefers-color-scheme: dark) {
        dialog {
            background: #1d2732;
            color: white;
        }
    }
</style>
