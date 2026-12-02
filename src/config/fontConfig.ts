/**
 * Font configuration (central entry point)
 *
 * All font settings are defined here (see https://docs.astro.build/en/guides/fonts):
 * - fontsList: Astro Font API definitions (auto-downloaded, cached, and optimized)
 * - fontConfig: Selected fonts and per-region overrides
 *
 * Supported providers:
 *   "google" | "fontsource" | "local" | "bunny" | "fontshare" | "npm"
 */
import type { FontDefinition, FontSelectionConfig } from "@/types/fontConfig";

// ─── Astro Font API definitions ────────────────────────────
// Restart the dev server after modifying fontsList.
export const fontsList: FontDefinition[] = [
	{
		name: "Zen Maru Gothic",
		cssVariable: "--font-zen-maru-gothic",
		provider: "fontsource",
		weights: ["300", "400", "500", "600", "700"],
		styles: ["normal"],
		subsets: ["latin", "cyrillic"],
		fallbacks: ["sans-serif"],
	},
	{
		name: "Inter",
		cssVariable: "--font-inter",
		provider: "fontsource",
		weights: ["300", "400", "500", "600", "700"],
		styles: ["normal"],
		subsets: ["latin", "cyrillic"],
		fallbacks: ["sans-serif"],
	},
	{
		name: "JetBrains Mono",
		cssVariable: "--font-jetbrains-mono",
		provider: "fontsource",
		weights: ["400", "700"],
		styles: ["normal"],
		subsets: ["latin", "cyrillic"],
		fallbacks: [
			"ui-monospace",
			"SFMono-Regular",
			"Menlo",
			"Monaco",
			"Consolas",
			"Liberation Mono",
			"Courier New",
			"monospace",
		],
	},
	// ─── Local font example ───
	// Place TTF/OTF/WOFF2 files in public/assets/fonts/ and reference their cssVariable below.
	{
		name: "GreatVibes Regular 2",
		cssVariable: "--font-greatvibes",
		provider: "local",
		options: {
			variants: [
				{
					src: ["./public/assets/fonts/GreatVibes-Regular-2.otf"],
				},
			],
		},
		fallbacks: ["sans-serif"],
	},
];

// ─── Font selection & per-region overrides ──────────────────
export const fontConfig: FontSelectionConfig = {
	// Enable custom fonts
	enable: true,
	// Active font CSS variable(s) from fontsList above ("system" = system fonts only)
	selected: ["system"],

	// Per-region font overrides (leave empty to inherit global selected font)
	// Home banner title font
	bannerTitleFont: "--font-zen-maru-gothic",
	// Home banner subtitle font
	bannerSubtitleFont: "--font-inter",
	// Navbar title font
	navbarTitleFont: "",
	// Code block font
	codeFont: "--font-jetbrains-mono",

	// Local font subsetting (processed at build time by scripts/subset-fonts.ts)
	subsetFonts: {
		"--font-greatvibes": {
			// Additional characters to include in the subset
			extraChars: "",
		},
	},
};
