export interface Photo {
	src: string;
	caption: string;
}

/** Real community photography, curated from BC + AI's published event galleries. */
export const PHOTOS: Record<string, Photo> = {
	'squatchy-group': { src: 'images/photos/squatchy-group.webp', caption: 'Squatchy Awards group photo — Vancouver AI meetup, December 2026' },
	'after-the-show': { src: 'images/photos/after-the-show.webp', caption: 'After the show — December 2026 meetup' },
	'birthday-candles': { src: 'images/photos/birthday-candles.webp', caption: 'Fifty candles — December 2026 meetup' },
	'stage-hands': { src: 'images/photos/stage-hands.webp', caption: 'December meetup on the Space Centre stage' },
	'stage-hug': { src: 'images/photos/stage-hug.webp', caption: 'On stage at the December 2026 meetup' },
	'stage-robotics': { src: 'images/photos/stage-robotics.webp', caption: 'Physical AI & Robotics, announced from the meetup stage' },
	'december-poster': { src: 'images/photos/december-poster.webp', caption: 'December 2026 meetup poster' },
	'squatchy-poster': { src: 'images/photos/squatchy-poster.webp', caption: 'The Squatchy Awards, December 2026' },
	'demo-room': { src: 'images/photos/demo-room.webp', caption: 'Demo room at a Vancouver AI meetup' },
	'prajwal-jarvis': { src: 'images/photos/prajwal-jarvis.webp', caption: 'Prajwal demoing Jarvis' },
	'film-club-panel': { src: 'images/photos/film-club-panel.webp', caption: 'AI Film Club live panel' },
	'film-club-stage': { src: 'images/photos/film-club-stage.webp', caption: 'AI Film Club on stage' },
	'film-club-courtyard': { src: 'images/photos/film-club-courtyard.webp', caption: 'AI Film Club at the Multimodal Media Lab' },
	'film-club-portrait': { src: 'images/photos/film-club-portrait.webp', caption: 'AI Film Club community portrait' },
	'futureproof-laughs': { src: 'images/photos/futureproof-laughs.webp', caption: 'Futureproof Festival opening night, October 2026' },
	'futureproof-totes': { src: 'images/photos/futureproof-totes.webp', caption: 'Futureproof totes — Swim Upstream' },
	'futureproof-audience': { src: 'images/photos/futureproof-audience.webp', caption: 'Futureproof Festival, day two' },
	'futureproof-audience-2': { src: 'images/photos/futureproof-audience-2.webp', caption: 'Futureproof Festival audience' },
	'futureproof-orange': { src: 'images/photos/futureproof-orange.webp', caption: 'Futureproof Festival, day three' },
	'futureproof-laptop': { src: 'images/photos/futureproof-laptop.webp', caption: 'Futureproof Festival, day three' },
	'futureproof-pool': { src: 'images/photos/futureproof-pool.webp', caption: 'Futureproof closing party at FriendsQuarters' },
	'meetup-mingling': { src: 'images/photos/meetup-mingling.webp', caption: 'Vancouver AI meetup, January 2025' },
	'november-cover': { src: 'images/photos/november-cover.webp', caption: 'November 2026 meetup cover art' },
	'shared-orbit': { src: 'images/photos/shared-orbit.webp', caption: 'September 2026 meetup art — Shared Orbit' },
	'human-agency': { src: 'images/photos/human-agency.webp', caption: 'September 2026 meetup art — Human Agency' },
	'local-ai-hero': { src: 'images/photos/local-ai-hero.webp', caption: 'Local AI Fundamentals — run local' },
	'local-ai-cohort': { src: 'images/photos/local-ai-cohort.webp', caption: 'Local AI Fundamentals cohort art' },
	'rap-instructors': { src: 'images/photos/rap-instructors.webp', caption: 'Responsible AI Professional instructors' },
	'aefl-10': { src: 'images/photos/aefl-10.webp', caption: 'AI Ethical Futures Lab #10, December 2026' },
	'community-tokens-card': { src: 'images/photos/community-tokens-card.webp', caption: 'Community Tokens — spend spare quota on real work' },
	'peter-lucas-jones': { src: 'images/photos/peter-lucas-jones.webp', caption: 'Peter Lucas Jones at Futureproof Festival' },
	'futureproof-stage': { src: 'images/photos/futureproof-stage.webp', caption: 'Futureproof Festival main stage' },
	'futureproof-robotics': { src: 'images/photos/futureproof-robotics.webp', caption: 'Robotics team at Futureproof' },
	'futureproof-lounge': { src: 'images/photos/futureproof-lounge.webp', caption: 'Futureproof closing party at FriendsQuarters' },
	'futureproof-signing': { src: 'images/photos/futureproof-signing.webp', caption: 'Book signing at Futureproof' },
	'naomi-klein': { src: 'images/photos/naomi-klein.webp', caption: 'Naomi Klein at Futureproof Festival' },
};

/** The home film strip: the community, in motion. */
export const FILM_STRIP = [
	'demo-room', 'squatchy-group', 'film-club-courtyard', 'futureproof-laughs',
	'after-the-show', 'futureproof-audience', 'stage-hug', 'film-club-panel',
	'futureproof-orange', 'birthday-candles', 'prajwal-jarvis', 'futureproof-pool',
	'meetup-mingling', 'film-club-stage', 'futureproof-laptop', 'stage-robotics',
	'futureproof-stage', 'futureproof-robotics', 'futureproof-lounge', 'futureproof-signing',
];

/** Hero polaroid stack. */
export const POLAROIDS = ['squatchy-group', 'film-club-panel', 'futureproof-laughs'];

/** Category tile photo headers. */
export const CATEGORY_PHOTOS: Record<string, string> = {
	'Hackathons & Sprints': 'demo-room',
	'Open Data & Community Archives': 'squatchy-group',
	'Ecosystem Tooling & Infra': 'prajwal-jarvis',
	'Creative & Physical Modalities': 'film-club-stage',
	'Learning & Research': 'local-ai-cohort',
	'Programs & Gatherings': 'futureproof-audience',
};

/** Published portraits/poster art for people in the index, keyed by exact name. */
export const PEOPLE_PORTRAITS: Record<string, string> = {
	'Gokhan Basaran': 'images/photos/people/gokhan-basaran.webp',
	'Kate Armstrong': 'images/photos/people/kate-armstrong.webp',
	'Michael Tippett': 'images/photos/people/michael-tippett.webp',
	'Simon Haworth': 'images/photos/people/simon-haworth.webp',
	'Udbhav Kansal': 'images/photos/people/udbhav-kansal.webp',
	'Kevin Friel': 'images/photos/people/kevin-friel.webp',
	'Kris Krüg': 'images/photos/people/kris-krug.webp',
	'Jos Duncan Asé': 'images/photos/people/jos-duncan-ase.webp',
	'Gordon Hamilton': 'images/photos/people/gordon-hamilton.webp',
	'Jonny Williams': 'images/photos/people/jonny-williams.webp',
	'Morten Rand-Hendriksen': 'images/photos/people/morten-rand-hendriksen.webp',
	'Prajwal Prashanth': 'images/photos/prajwal-jarvis.webp',
	'Peter Lucas Jones': 'images/photos/peter-lucas-jones.webp',
};

/** Meetup-era photography by month, for archive thumbnails. */
export const ERA_PHOTOS: { month: string; src: string; caption: string }[] = [
	{ month: '2024-11', src: 'images/photos/era/2024-11.webp', caption: 'Vancouver AI meetup stage, November 2024' },
	{ month: '2025-01', src: 'images/photos/meetup-mingling.webp', caption: 'Vancouver AI meetup, January 2025' },
	{ month: '2025-03', src: 'images/photos/era/2025-03.webp', caption: 'BC + AI mission patch, March 2025' },
	{ month: '2025-04', src: 'images/photos/era/2025-04.webp', caption: 'Demo room, April 2025' },
	{ month: '2025-05', src: 'images/photos/era/2025-05.webp', caption: 'Meetup afterglow, May 2025' },
	{ month: '2025-06', src: 'images/photos/era/2025-06.webp', caption: 'Meetup skewers, June 2025' },
	{ month: '2025-09', src: 'images/photos/era/2025-09.webp', caption: 'Vancouver AI meetup, September 2025' },
	{ month: '2026-01', src: 'images/photos/era/2026-01.webp', caption: 'Meetup sushi, January 2026' },
];

/** Nearest era photo at or before a date; falls back to the earliest. */
export function eraPhoto(date: string) {
	const month = date.slice(0, 7);
	const eligible = ERA_PHOTOS.filter(e => e.month <= month);
	return eligible.length ? eligible[eligible.length - 1] : ERA_PHOTOS[0];
}

/** Home gallery masonry. */
export const GALLERY: Photo[] = [
	{ src: 'images/photos/futureproof-stage.webp', caption: 'Futureproof Festival main stage, October 2026' },
	{ src: 'images/photos/futureproof-knitting.webp', caption: 'Futureproof opening night' },
	{ src: 'images/photos/squatchy-group.webp', caption: 'Squatchy Awards group photo — December 2026' },
	{ src: 'images/photos/film-club-courtyard.webp', caption: 'AI Film Club at the Multimodal Media Lab' },
	{ src: 'images/photos/futureproof-signing.webp', caption: 'Book signing at Futureproof, day three' },
	{ src: 'images/photos/demo-room.webp', caption: 'Demo room at a Vancouver AI meetup' },
	{ src: 'images/photos/futureproof-portrait.webp', caption: 'Futureproof Festival, day three' },
	{ src: 'images/photos/futureproof-robotics.webp', caption: 'Robotics team at Futureproof, day two' },
	{ src: 'images/photos/after-the-show.webp', caption: 'After the show — December 2026 meetup' },
	{ src: 'images/photos/futureproof-lounge.webp', caption: 'Futureproof closing party at FriendsQuarters' },
	{ src: 'images/photos/film-club-panel.webp', caption: 'AI Film Club live panel' },
	{ src: 'images/photos/futureproof-laptops.webp', caption: 'Futureproof opening night' },
];
