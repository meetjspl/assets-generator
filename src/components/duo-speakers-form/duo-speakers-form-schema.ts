import { z } from 'zod/v4';

export const EMPTY_DUO_SPEAKER = {
	firstName: '',
	lastName: '',
};

const duoSpeakerSchema = z.object({
	firstName: z.string().min(1),
	lastName: z.string().min(1),
	photo: z.file().optional(),
});

export const duoSpeakersFormSchema = z.object({
	speakers: z.tuple([duoSpeakerSchema, duoSpeakerSchema]),
	talkTitle: z.string().min(1),
	talkSubtitle: z.string().optional(),
	city: z.string().min(1),
	date: z.date(),
});

export type DuoSpeakersFormValues = z.infer<typeof duoSpeakersFormSchema>;
export type DuoSpeakerValues = z.infer<typeof duoSpeakerSchema>;
