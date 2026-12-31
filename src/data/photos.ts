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
	'naomi-klein': { src: 'images/photos/naomi-klein.webp', caption: 'Naomi Klein at Futureproof Festival' },
};

/** The home film strip: the community, in motion. */
export const FILM_STRIP = [
	'demo-room', 'squatchy-group', 'film-club-courtyard', 'futureproof-laughs',
	'after-the-show', 'futureproof-audience', 'stage-hug', 'film-club-panel',
	'futureproof-orange', 'birthday-candles', 'prajwal-jarvis', 'futureproof-pool',
	'meetup-mingling', 'film-club-stage', 'futureproof-laptop', 'stage-robotics',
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
