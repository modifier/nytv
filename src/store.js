import { writable } from 'svelte/store';
import { sortedChannels } from './channelUtils';
import { autoKey, rainSchedule } from './rain.js';

const activeRainKey = 'rainActiveStart';

function createNyTvStore() {
    // Индекс меняется при обновлении каталога и после окончания спецэфиров.
    const saved = localStorage.getItem('selectedChannelUrl');
    // При перезагрузке в последние шесть минут продолжаем только в той же вкладке.
    const { start, due } = rainSchedule(new Date());
    const resume = due && localStorage.getItem(autoKey) === 'true'
        && sessionStorage.getItem(activeRainKey) === String(start);
    const { subscribe, update } = writable({
        selectedChannel: resume ? null : Math.max(0, sortedChannels.findIndex(channel => channel.source === saved)),
        rainStart: resume ? start : null,
        needToScrollIntoView: !resume
    });

    function select(selectedChannel, needToScrollIntoView) {
        sessionStorage.removeItem(activeRainKey);
        localStorage.setItem('selectedChannelUrl', sortedChannels[selectedChannel].source);
        return { selectedChannel, needToScrollIntoView };
    }

    function step(direction) {
        update(state => {
            const count = sortedChannels.length;
            const current = state.selectedChannel ?? (direction > 0 ? -1 : 0);
            return select((current + direction + count) % count, true);
        });
    }

    return {
        subscribe,
        playRain: (rainStart = null) => update(() => {
            if (rainStart === null) sessionStorage.removeItem(activeRainKey);
            else sessionStorage.setItem(activeRainKey, String(rainStart));
            return { selectedChannel: null, rainStart, needToScrollIntoView: false };
        }),
        setChannel: id => update(() => select(id, false)),
        nextChannel: () => step(1),
        prevChannel: () => step(-1),
        resetScrollIntoView: () => update(state => ({
            ...state,
            needToScrollIntoView: false,
        }))
    };
}

export const nytvStore = createNyTvStore();
