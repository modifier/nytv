// Проверено 30.12.2026. source — страница вещателя, video — HLS, url — встраиваемый плеер.
function youtube(id, source) {
    return {
        url: `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1`,
        source: source || `https://www.youtube.com/watch?v=${id}`
    };
}

// Время начала в UTC. Скрываем разовые эфиры при следующей загрузке.
const specialExpiry = '2027-01-01T09:00:00Z';

function special(id, start) {
    return { ...youtube(id), start, expires: specialExpiry };
}

export default [
    {
        timezoneName: 'Asia/Tokyo',
        title: 'NHK World',
        countryCode: 'jp',
        lang: 'EN',
        ...youtube('IimtbuqYIE8', 'https://www.youtube.com/@NHKWORLDJAPAN/live')
    },
    {
        timezoneName: 'Asia/Seoul',
        title: 'Сеул · 2027',
        countryCode: 'kr',
        lang: 'KO',
        ...special('iRVuCQgnMi4', '31 дек · 13:30')
    },
    {
        timezoneName: 'Asia/Yakutsk',
        title: 'НВК Саха',
        countryCode: 'ru',
        lang: 'SAH/RU',
        video: 'https://live-saha.cdnvideo.ru/saha/saha/playlist.m3u8',
        source: 'https://nvk-online.ru/online/'
    },
    {
        timezoneName: 'Asia/Irkutsk',
        title: 'АИСТ · Иркутск',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://live2-aisttv.cdnvideo.ru/aisttv2/aisttv.sdp/playlist.m3u8',
        source: 'https://aisttv.ru/'
    },
    {
        timezoneName: 'Asia/Hong_Kong',
        title: 'Гонконг · 2027',
        countryCode: 'hk',
        lang: 'ZH/EN',
        ...special('9ZmGmObEO5g', '31 дек · 15:11')
    },
    {
        timezoneName: 'Asia/Taipei',
        title: 'Тайбэй · 2027',
        countryCode: 'tw',
        lang: 'ZH',
        source: 'https://www.youtube.com/watch?v=eU_FmspT3F4',
        start: '31 дек · 15:50',
        expires: specialExpiry
    },
    {
        timezoneName: 'Asia/Singapore',
        title: 'CNA',
        countryCode: 'sg',
        lang: 'EN',
        ...youtube('-PWMxjBgr0k', 'https://www.youtube.com/@channelnewsasia/live')
    },
    {
        timezoneName: 'Asia/Novosibirsk',
        title: 'Сибирь 24',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://live-gtrk.smotrim.ru/vgtrk/novosibirsk/sibir24-hd/index.m3u8',
        source: 'https://www.nsktv.ru/onair/sibir_24/'
    },
    {
        timezoneName: 'Asia/Krasnoyarsk',
        title: 'ТВК · Красноярск',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://air.tvk6.ru/tvk24/index.m3u8',
        source: 'https://tvknews.ru/'
    },
    {
        timezoneName: 'Asia/Bangkok',
        title: 'Бангкок · 2027',
        countryCode: 'th',
        lang: 'TH',
        source: 'https://www.youtube.com/@ICONSIAM/streams',
        expires: specialExpiry
    },
    {
        timezoneName: 'Asia/Yangon',
        title: 'Myanmar ITV',
        countryCode: 'mm',
        lang: 'EN',
        video: 'https://s.myanmaritv.com/hls/mitv.m3u8',
        source: 'https://www.myanmaritv.com/mitv-live'
    },
    {
        timezoneName: 'Asia/Yangon',
        title: 'DVB TV',
        countryCode: 'mm',
        lang: 'MY',
        video: 'https://live-stream.dvb.no/hls/stream_src/index.m3u8',
        source: 'https://burmese.dvb.no/'
    },
    {
        timezoneName: 'Asia/Omsk',
        title: '12 канал · Омск',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://12channel.bonus-tv.ru/cdn/12channel/playlist.m3u8',
        source: 'https://12-kanal.ru/'
    },
    {
        timezoneName: 'Asia/Bishkek',
        title: 'УТРК',
        countryCode: 'kg',
        lang: 'KY/RU',
        video: 'https://stream.utrk.kg/tv/utrk2026/playlist.m3u8',
        source: 'https://utrk.kg/live/tv'
    },
    {
        timezoneName: 'Asia/Dhaka',
        title: 'Jamuna TV',
        countryCode: 'bd',
        lang: 'BN',
        ...youtube('oMEN4rhz-Zc', 'https://www.youtube.com/@JamunaTVbd/live')
    },
    {
        timezoneName: 'Asia/Kathmandu',
        title: 'Capital TV HD',
        countryCode: 'np',
        lang: 'NE',
        video: 'https://streaming.tvnepal.com/hls/capitaltv/capitaltv.m3u8',
        source: 'https://capitaltvhd.com/'
    },
    {
        timezoneName: 'Asia/Kolkata',
        title: 'Мумбаи · 2027',
        countryCode: 'in',
        lang: 'EN',
        ...special('qvYQrJV_cV0', '31 дек · 18:15')
    },
    {
        timezoneName: 'Asia/Kolkata',
        title: 'CNN-News18',
        countryCode: 'in',
        lang: 'EN',
        video: 'https://n18syndication.akamaized.net/bpk-tv/CNN_News18_NW18_MOB/output01/master.m3u8',
        source: 'https://www.news18.com/livetv/'
    },
    {
        timezoneName: 'Asia/Yekaterinburg',
        title: 'ОТВ · Урал',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://vd.obltv.ru/watch/air.m3u8',
        source: 'https://obltv.ru/live'
    },
    {
        timezoneName: 'Asia/Almaty',
        title: 'Астана ТВ',
        countryCode: 'kz',
        lang: 'KK/RU',
        url: 'https://live.astanatv.kz/embed/astana?adquiet=on',
        source: 'https://astanatv.kz/ru/live'
    },
    {
        timezoneName: 'Asia/Kabul',
        title: 'RTA 1',
        countryCode: 'af',
        lang: 'PS/FA',
        video: 'https://rta-tv.akamaized.net/live/SD/RTA-1/RTA/RTA-1.m3u8',
        source: 'https://rta.af/broadcasts'
    },
    {
        timezoneName: 'Asia/Dubai',
        title: 'Дубай · 2027',
        countryCode: 'ae',
        lang: 'EN',
        ...special('e9eUa-Ab06Q', '31 дек · 17:00')
    },
    {
        timezoneName: 'Europe/Samara',
        title: 'Самара 24',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://live-gtrk.smotrim.ru/vgtrk/samara/samara24-hd/index.m3u8',
        source: 'https://tvsamara.ru/channels/samara-24/'
    },
    {
        timezoneName: 'Europe/Samara',
        title: 'Самара-ГИС',
        countryCode: 'ru',
        lang: 'RU',
        video: 'https://tv.samaragis.ru/new/new/tracks-v1a1/mono.m3u8',
        source: 'https://samaragis.ru/efir/'
    },
    {
        timezoneName: 'Asia/Tehran',
        title: 'Tehran TV',
        countryCode: 'ir',
        lang: 'FA',
        url: 'https://telewebion.ir/live/tehran',
        source: 'https://telewebion.ir/live/tehran'
    },
    {
        timezoneName: 'Europe/Moscow',
        title: 'Москва 24',
        countryCode: 'ru',
        lang: 'RU',
        url: 'https://www.m24.ru/tv',
        source: 'https://www.m24.ru/live'
    },
    {
        timezoneName: 'Europe/Moscow',
        title: 'Первый канал',
        countryCode: 'ru',
        lang: 'RU',
        source: 'https://www.1tv.ru/live'
    },
    {
        timezoneName: 'Europe/Istanbul',
        title: 'TRT World',
        countryCode: 'tr',
        lang: 'EN',
        video: 'https://tv-trtworld.medya.trt.com.tr/master.m3u8',
        source: 'https://www.youtube.com/@trtworld/live'
    },
    {
        timezoneName: 'Europe/Tallinn',
        title: 'ETV+',
        countryCode: 'ee',
        lang: 'RU',
        url: 'https://otse.err.ee/k/etvpluss/otse',
        source: 'https://etvpluss.err.ee/otse'
    },
    {
        timezoneName: 'Europe/Kaliningrad',
        title: 'Каскад',
        countryCode: 'ru',
        lang: 'RU',
        url: 'https://kaskad.tv/efir',
        source: 'https://kaskad.tv/efir'
    },
    {
        timezoneName: 'Asia/Jerusalem',
        title: 'i24NEWS',
        countryCode: 'il',
        lang: 'EN',
        ...youtube('2vHbeDNtbU0', 'https://www.youtube.com/@i24NEWS_EN/live')
    },
    {
        timezoneName: 'Europe/Brussels',
        title: 'Euronews',
        countryCode: 'be',
        lang: 'RU',
        ...youtube('lwYzwdBiaho', 'https://www.youtube.com/@euronewsru/live')
    },
    {
        timezoneName: 'Europe/Paris',
        title: 'France 24',
        countryCode: 'fr',
        lang: 'EN',
        ...youtube('HvZt-nh9sGg', 'https://www.france24.com/en/live')
    },
    {
        timezoneName: 'Europe/London',
        title: 'Лондон · 2027',
        countryCode: 'gb',
        lang: 'EN',
        ...special('xTdk07zjml4', '31 дек · 23:00')
    },
    {
        timezoneName: 'Europe/London',
        title: 'Sky News',
        countryCode: 'gb',
        lang: 'EN',
        ...youtube('53SxFKpbKDE', 'https://www.youtube.com/@SkyNews/live')
    },
    {
        timezoneName: 'Europe/London',
        title: 'Sky · Весь мир',
        countryCode: 'gb',
        lang: 'EN',
        ...special('q4VMCe9NDug', '31 дек · 06:30')
    },
    {
        timezoneName: 'Atlantic/Cape_Verde',
        title: 'TV Cidade',
        countryCode: 'cv',
        lang: 'PT/KEA',
        video: 'https://stmv1.srvif.com/tvcidade/tvcidade/playlist.m3u8',
        source: 'https://tvcidade.cv/'
    },
    {
        timezoneName: 'Atlantic/Azores',
        title: 'RTP Açores',
        countryCode: 'pt',
        lang: 'PT',
        source: 'https://www.rtp.pt/play/direto/rtpacores'
    },
    {
        timezoneName: 'America/Nuuk',
        title: 'KNR 1',
        countryCode: 'gl',
        lang: 'KL/DA',
        ...youtube('xP4IQFTgVQU', 'https://knr.gl/da/tv/live')
    },
    {
        timezoneName: 'America/Argentina/Buenos_Aires',
        title: 'Todo Noticias',
        countryCode: 'ar',
        lang: 'ES',
        ...youtube('cb12KmMMDJA', 'https://tn.com.ar/envivo/24hs/')
    },
    {
        timezoneName: 'America/Sao_Paulo',
        title: 'Canal Gov',
        countryCode: 'br',
        lang: 'PT',
        ...youtube('N_mB1gg8uGY', 'https://www.youtube.com/@canalgov/live')
    }
];
