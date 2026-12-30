import meetups from '../data/meetups.json';

export interface SpeakerNode {
	name: string;
	count: number;
}

export interface SpeakerEdge {
	a: string;
	b: string;
	weight: number;
}

/** The speaker co-appearance network, derived from the open meetup archive. */
export function speakerNetwork(): { nodes: SpeakerNode[]; edges: SpeakerEdge[] } {
	const counts = new Map<string, number>();
	const edgeWeights = new Map<string, number>();

	for (const m of meetups) {
		const speakers = [...new Set(m.speakers)];
		for (const s of speakers) counts.set(s, (counts.get(s) ?? 0) + 1);
		for (let i = 0; i < speakers.length; i++) {
			for (let j = i + 1; j < speakers.length; j++) {
				const key = [speakers[i], speakers[j]].sort().join('\u0000');
				edgeWeights.set(key, (edgeWeights.get(key) ?? 0) + 1);
			}
		}
	}

	const nodes = [...counts.entries()]
		.map(([name, count]) => ({ name, count }))
		.sort((x, y) => y.count - x.count || x.name.localeCompare(y.name));

	const edges = [...edgeWeights.entries()].map(([key, weight]) => {
		const [a, b] = key.split('\u0000');
		return { a, b, weight };
	});

	return { nodes, edges };
}
