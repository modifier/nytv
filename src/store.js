import { writable } from 'svelte/store';
import { sortedChannels } from './channelUtils';

function createNyTvStore() {
    // Индекс меняется при обновлении каталога и после окончания спецэфиров.
    const saved = localStorage.getItem('selectedChannelUrl');
    const { subscribe, update } = writable({
        selectedChannel: Math.max(0, sortedChannels.findIndex(channel => channel.source === saved)),
        needToScrollIntoView: true
    });

    function select(channelId, needToScrollIntoView) {
        const count = sortedChannels.length;
        const selectedChannel = (channelId + count) % count;
        localStorage.setItem('selectedChannelUrl', sortedChannels[selectedChannel].source);
        return { selectedChannel, needToScrollIntoView };
    }

    return {
        subscribe,
        setChannel: id => update(() => select(id, false)),
        nextChannel: () => update(state => select(state.selectedChannel + 1, true)),
        prevChannel: () => update(state => select(state.selectedChannel - 1, true)),
        resetScrollIntoView: () => update(state => ({
            ...state,
            needToScrollIntoView: false,
        }))
    };
}

export const nytvStore = createNyTvStore();
