import { Tab, Tabs } from '@heroui/react';

import { DuoSpeakersForm } from '@/components/duo-speakers-form';
import { EventForm } from '@/components/event-form';
import { MainLayout } from '@/components/main-layout';
import { NewCityForm } from '@/components/new-city-form';
import { SpeakerForm } from '@/components/speaker-form';
import { SpeakersForm } from '@/components/speakers-form';

export const App = () => (
	<MainLayout>
		<Tabs aria-label="Asset type" color="primary" fullWidth>
			<Tab key="event" title="Event">
				<EventForm />
			</Tab>
			<Tab key="speaker" title="Speaker">
				<SpeakerForm />
			</Tab>
			<Tab key="duo-speakers" title="Duo speakers">
				<DuoSpeakersForm />
			</Tab>
			<Tab key="speakers" title="All speakers">
				<SpeakersForm />
			</Tab>
			<Tab key="new-city" title="New city">
				<NewCityForm />
			</Tab>
		</Tabs>
	</MainLayout>
);
