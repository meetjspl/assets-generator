import { EventFormThumbnailMeetjsLogo } from '@/components/event-form/event-form-thumbnail/event-form-thumbnail-meetjs-logo';
import { getCityHero } from '@/data/city-heroes';

interface CityLogoProps {
	readonly city?: string;
}

export const CityLogo = ({ city }: CityLogoProps) => {
	const hero = getCityHero(city);

	return (
		<div className="flex shrink-0 items-end gap-4">
			<div className="flex flex-col">
				<EventFormThumbnailMeetjsLogo />
				{city && (
					<span className="mt-2 text-[51px] leading-none font-bold text-green">
						{city}
					</span>
				)}
			</div>
			{hero && (
				<img src={hero.src} alt={hero.alt} className="h-[127px] w-auto" />
			)}
		</div>
	);
};
