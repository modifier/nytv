import channels from './channels.js';

function getOffset(timeZone, date) {
    const parts = new Intl.DateTimeFormat('en', { timeZone, timeZoneName: 'longOffset' })
        .formatToParts(date);
    const zone = parts.find(part => part.type === 'timeZoneName').value;
    if (zone === 'GMT') return 0;
    const [hours, minutes] = zone.slice(4).split(':').map(Number);
    return (zone[3] === '-' ? -1 : 1) * (hours * 60 + minutes);
}

function formatOffset(minutes) {
    if (!minutes) return '';
    const sign = minutes < 0 ? '−' : '+';
    const value = Math.abs(minutes);
    const fraction = value % 60;
    return sign + Math.floor(value / 60) + (fraction ? ':' + String(fraction).padStart(2, '0') : '');
}

export function buildGuide(date) {
    const sortedChannels = channels
        .filter(channel => !channel.expires || date < new Date(channel.expires))
        .map(channel => ({
            ...channel,
            external: !channel.video && !channel.url,
            offset: getOffset(channel.timezoneName, date)
        }))
        .sort((a, b) => b.offset - a.offset);

    const groups = new Map();
    sortedChannels.forEach((channel, id) => {
        const { offset, timezoneName } = channel;
        if (!groups.has(offset)) {
            groups.set(offset, {
                timezoneName,
                utc: 'UTC' + formatOffset(offset),
                channels: []
            });
        }
        groups.get(offset).channels.push({ ...channel, id });
    });

    return { sortedChannels, allTimezones: [...groups.values()] };
}

export const { sortedChannels, allTimezones } = buildGuide(new Date());
