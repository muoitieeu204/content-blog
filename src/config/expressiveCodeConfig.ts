import type { ExpressiveCodeConfig } from "../types/expressiveCodeConfig";

/**
 * Expressive Code configuration
 * @see https://expressive-code.com/
 * Restart the Astro dev server after modifying this file.
 */

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Dark mode theme
	darkTheme: "one-dark-pro",

	// Light mode theme
	lightTheme: "one-light",

	// More themes: https://expressive-code.com/guides/themes/

	// Collapsible code blocks plugin
	pluginCollapsible: {
		enable: true, // Enable collapsing
		lineThreshold: 15, // Show collapse button when lines exceed this threshold
		previewLines: 8, // Number of preview lines when collapsed
		defaultCollapsed: true, // Collapse long code blocks by default
	},

	// Language badge plugin (shows language name in top-right corner)
	pluginLanguageBadge: {
		// Enable language badge plugin
		enable: true,
	},

	// Language logo plugin (shows language icon in bottom-right corner)
	pluginLanguageLogo: {
		// Enable language logo plugin
		enable: false,
		// Logo color mode:
		//   "mono"     - Monochrome, adapts to light/dark theme (default)
		//   "original" - Original brand color of each language icon
		//   "theme"    - Code block foreground color
		//   "#ff6600"  - Custom hex color
		color: "mono",
		// Languages to exclude from showing a logo
		excludedLangs: [],
	},
};
