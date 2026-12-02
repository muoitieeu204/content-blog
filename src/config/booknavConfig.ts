import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// Bookmarks page configuration
export const booknavPageConfig: BooknavPageConfig = {
	// Page title (leave empty to use i18n translation)
	title: "",

	// Page description (leave empty to use i18n translation)
	description: "",

	// Auto-fetch favicon configuration
	favicon: {
		// Automatically fetch target site favicon when icon is omitted
		enabled: true,

		// Favicon API URL ({domain} is replaced with the target domain)
		// Examples:
		//   https://a.favicon.im/{domain}
		//   https://favicon.im/{domain}
		api: "https://a.favicon.im/{domain}",
	},
};

// Bookmark groups configuration
// Each item is a group containing bookmark items
export const booknavConfig: BooknavGroup[] = [
	// Add your bookmark groups here:
	// {
	// 	id: "dev",
	// 	name: "Development",
	// 	icon: "material-symbols:code-rounded",
	// 	desc: "Useful developer resources",
	// 	weight: 100,
	// 	items: [
	// 		{
	// 			title: "GitHub",
	// 			url: "https://github.com",
	// 			desc: "Code hosting platform",
	// 			icon: "fa7-brands:github",
	// 			weight: 10,
	// 		},
	// 	],
	// },
];
