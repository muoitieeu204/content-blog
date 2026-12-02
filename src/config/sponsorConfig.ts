import type { SponsorConfig } from "../types/sponsorConfig";

export const sponsorConfig: SponsorConfig = {
	// Page title (leave empty to use i18n translation)
	title: "",

	// Page description (leave empty to use i18n translation)
	description: "",

	// Explanation of how sponsorships are used
	usage:
		"Your support helps cover hosting costs and keeps this site going. Thank you!",

	// Show sponsors list
	showSponsorsList: true,

	// Show comments section (requires commentConfig.ts to be enabled)
	showComment: true,

	// Show sponsor button at the bottom of post pages
	showButtonInPost: true,

	// Sponsor / donation methods
	methods: [
		// Add your sponsor/donation methods here
	],

	// Sponsors list (optional)
	sponsors: [],
};
