import type { DynamicConfig } from "@/types/dynamicConfig";

export const dynamicConfig: DynamicConfig = {
	// Page title (leave empty to use i18n translation)
	title: "",

	// Page description (leave empty to use i18n translation)
	description: "",

	// Profile link URL for the avatar and name (internal path or full URL)
	profileUrl: "/about/",

	// Enable comments for each moment (requires commentConfig.ts to be enabled)
	showComment: true,

	// Number of items per page
	itemsPerPage: 20,

	// Moments JSON data URL (default: "/api/dynamic.json", ignored when memos.enable is true)
	apiUrl: "/api/dynamic.json",

	// ========== Memos Configuration ==========
	// When enabled, fetches moments live from the Memos API and ignores apiUrl.
	// Make sure CORS is configured on your Memos instance.
	memos: {
		// Enable Memos data source
		enable: false,

		// Memos instance URL
		apiUrl: "https://memos.example.com",

		// Memos user identifier, e.g. "users/your-username" (case-sensitive)
		parent: "users/xiaye",
	},
};
