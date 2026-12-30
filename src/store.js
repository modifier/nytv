import { writable } from 'svelte/store';
import { sortedChannels } from './channelUtils';

function createNyTvStore() {
    // Индекс меняется при обновлении каталога и после окончания спецэфиров.
    const saved = localStorage.getItem('selectedChannelUrl');
    const { subscribe, update } = writable({
        selectedChannel: Math.max(0, sortedChannels.findIndex(channel => channel.source === saved)),
        needToScrollIntoView: true
    });

    function select(selectedChannel, needToScrollIntoView) {
        localStorage.setItem('selectedChannelUrl', sortedChannels[selectedChannel].source);
        return { selectedChannel, needToScrollIntoView };
    }

    function step(direction) {
        update(state => {
            const count = sortedChannels.length;
            return select((state.selectedChannel + direction + count) % count, true);
        });
    }

    return {
        subscribe,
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
