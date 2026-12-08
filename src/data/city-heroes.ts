import wroclawDwarf from '@/assets/heroes/wroclaw-dwarf.png';

import type { cities } from './cities';

type City = (typeof cities)[number];

export interface CityHero {
	readonly src: string;
	readonly alt: string;
}

export const cityHeroes: Partial<Record<City, CityHero>> = {
	Wrocław: { src: wroclawDwarf, alt: 'Wrocław dwarf' },
};

export const getCityHero = (city?: string) =>
	city ? cityHeroes[city as City] : undefined;
