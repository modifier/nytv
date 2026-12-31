import assert from 'node:assert/strict';
import { mock } from 'node:test';
import { createMovieSync, moviePosition, rainSchedule, watchNewYear } from '../src/rain.js';

const start = new Date(2026, 11, 31, 23, 54).getTime();
const midnight = new Date(2027, 0, 1).getTime();
assert.equal(rainSchedule(new Date(2026, 11, 30, 23, 54)).due, false);
assert.equal(rainSchedule(new Date(start - 1)).due, false);
assert.equal(rainSchedule(new Date(start)).start, start);
assert.equal(rainSchedule(new Date(start)).due, true);
assert.equal(rainSchedule(new Date(midnight - 1), '2026').due, false);
assert.equal(rainSchedule(new Date(midnight)).due, false);
assert.equal(rainSchedule(new Date(2027, 11, 31, 23, 54), '2026').due, true);
assert.equal(moviePosition(start, midnight), 360);
assert.equal(moviePosition(start, start + 12500), 12.5);

const storage = new Map();
globalThis.localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, String(value))
};
globalThis.document = new EventTarget();
globalThis.window = new EventTarget();
mock.timers.enable({ apis: ['Date', 'setTimeout'], now: start - 65000 });
const launches = [];
const play = time => launches.push(time);
let stop = watchNewYear(play);
mock.timers.tick(60000);
mock.timers.tick(4999);
assert.deepEqual(launches, []);
mock.timers.tick(1);
document.dispatchEvent(new Event('visibilitychange'));
window.dispatchEvent(new Event('pageshow'));
stop();
stop = watchNewYear(play);
assert.deepEqual(launches, [start]);
stop();

storage.clear();
mock.timers.tick(12500);
stop = watchNewYear(play);
assert.equal(moviePosition(launches.at(-1)), 12.5);
assert.equal(launches.length, 2);
stop();
mock.timers.reset();

// Моделируем запоздалый старт, буферизацию и задержку самой перемотки в 200 мс.
let position = 0;
let state = 1;
const player = {
    getPlayerState: () => state,
    getCurrentTime: () => position,
    seekTo: seconds => { position = seconds; }
};
const sync = createMovieSync(start);
createMovieSync(null)(player, start + 12000);
assert.equal(position, 0);
sync(player, start + 12000);
assert.equal(position, 12.2);
state = 3;
sync(player, start + 18000);
assert.equal(position, 12.2);
state = 1;
sync(player, start + 20000);
position += (midnight - (start + 20000 + 200)) / 1000;
assert.equal(position, 360);
sync(player, midnight + 10000);
assert.equal(position, 360);
console.log('Автозапуск и синхронизация мультфильма проверены');
