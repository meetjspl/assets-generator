export interface HelperRoleConfig {
	/** Shown above the helper's name on the graphic. */
	readonly label: string;
	/** Used when the form leaves the headline empty. */
	readonly defaultHeadline: string;
	/** Frames the photo like a camera viewfinder. */
	readonly viewfinder?: boolean;
}

export const helperRoles = {
	photographer: {
		label: 'Photographer',
		defaultHeadline: 'The one behind the lens tonight',
		viewfinder: true,
	},
} as const satisfies Record<string, HelperRoleConfig>;

export type HelperRole = keyof typeof helperRoles;

export const helperRoleIds = Object.keys(helperRoles) as [
	HelperRole,
	...HelperRole[],
];
