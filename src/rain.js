export const movieId = 'quyaaszg6jc';
export const movieTitle = 'Будет ласковый дождь';
export const autoKey = 'rainAuto';
const yearKey = 'rainLastYear';
const midnightPosition = 6 * 60;

// Конструктор с локальными компонентами учитывает часовой пояс устройства.
export function rainSchedule(now, lastYear) {
    const year = now.getFullYear();
    const start = new Date(year + 1, 0, 1).getTime() - midnightPosition * 1000;
    return {
        start,
        year: String(year),
        due: now.getTime() >= start && lastYear !== String(year)
    };
}

export function moviePosition(start, now = Date.now()) {
    return start == null ? 0 : Math.max(0, (now - start) / 1000);
}

// Не накапливаем время таймера: после загрузки и буферизации сверяемся с часами.
export function createMovieSync(start) {
    let lastSeek = -Infinity;
    let seekDelay = 0.2;
    return (player, now = Date.now()) => {
        if (start == null || player.getPlayerState() !== 1) return;
        const target = moviePosition(start, now);
        if (target > midnightPosition || now - lastSeek < 1000) return;
        const lag = target - player.getCurrentTime();
        if (lag < 0.05 && lag > -0.3) return;
        // Перемотка сама занимает время. Учитываем остаточное отставание после неё.
        if (now - lastSeek < 2500) {
            seekDelay = Math.min(1, Math.max(0, seekDelay + lag));
        }
        lastSeek = now;
        player.seekTo(Math.min(midnightPosition, target + seekDelay), true);
    };
}

export function watchNewYear(play) {
    let timer;
    function check() {
        clearTimeout(timer);
        const now = new Date();
        const { start, year, due } = rainSchedule(now, localStorage.getItem(yearKey));
        if (due) {
            localStorage.setItem(yearKey, year);
            play(start);
        }
        // Периодически пересчитываем время на случай перевода часов.
        const remaining = start - now.getTime();
        timer = setTimeout(check, remaining > 0 ? Math.min(remaining, 60000) : 60000);
    }

    check();
    document.addEventListener('visibilitychange', check);
    window.addEventListener('pageshow', check);
    return () => {
        clearTimeout(timer);
        document.removeEventListener('visibilitychange', check);
        window.removeEventListener('pageshow', check);
    };
}
