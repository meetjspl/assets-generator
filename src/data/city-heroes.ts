import opoleBolko from '@/assets/heroes/opole-bolko.png';
import wroclawDwarf from '@/assets/heroes/wroclaw-dwarf.png';

import type { cities } from './cities';

type City = (typeof cities)[number];

export interface CityHero {
	readonly src: string;
	readonly alt: string;
}

export const cityHeroes: Partial<Record<City, CityHero>> = {
	Wrocław: { src: wroclawDwarf, alt: 'Wrocław dwarf' },
	Opole: { src: opoleBolko, alt: 'Opole bolko' },
};

export const getCityHero = (city?: string) =>
	city ? cityHeroes[city as City] : undefined;
