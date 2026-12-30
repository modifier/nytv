import assert from 'node:assert/strict';
import { buildGuide } from '../src/channelUtils.js';

const night = buildGuide(new Date('2026-12-31T21:00:00Z'));
const { sortedChannels, allTimezones } = night;
assert.deepEqual(allTimezones.map(group => group.utc), [
    'UTC+9', 'UTC+8', 'UTC+7', 'UTC+6:30',
    'UTC+6', 'UTC+5:45', 'UTC+5:30', 'UTC+5', 'UTC+4:30', 'UTC+4', 'UTC+3:30',
    'UTC+3', 'UTC+2', 'UTC+1', 'UTC', 'UTC−1', 'UTC−2', 'UTC−3'
]);

const sources = new Set();
for (const { channels } of allTimezones) {
    for (const channel of channels) {
        assert.equal(sortedChannels[channel.id].source, channel.source);
        assert(!sources.has(channel.source), channel.title);
        sources.add(channel.source);
        assert.equal(new URL(channel.source).protocol, 'https:');
        assert(!(channel.url && channel.video), channel.title);
        if (channel.video || channel.url) {
            assert.equal(new URL(channel.video || channel.url).protocol, 'https:');
        }
        // В момент местной полуночи на часах каждого канала должно быть 00:00.
        const midnight = new Date(Date.UTC(2027, 0, 1, 0, -channels[0].offset));
        assert.equal(midnight.toLocaleTimeString('en-GB', {
            timeZone: channel.timezoneName, hour: '2-digit', minute: '2-digit'
        }), '00:00', channel.title);
    }
}
assert.equal(sources.size, sortedChannels.length);
const after = buildGuide(new Date('2027-01-02T00:00:00Z'));
assert.deepEqual(after.sortedChannels, sortedChannels.filter(channel => !channel.expires));
assert.deepEqual(after.allTimezones.map(group => group.utc), allTimezones.map(group => group.utc));
console.log(`Проверено каналов и спецэфиров — ${sources.size}, часовых поясов — ${allTimezones.length}`);
