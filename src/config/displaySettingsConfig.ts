import type { DisplaySettingsConfig } from "../types/displaySettingsConfig";
import { resolveDisplaySettingsConfig } from "../utils/display-settings-utils";

// Display settings panel toggles
// Controls which runtime appearance options are visible to visitors.

export const displaySettingsConfig: DisplaySettingsConfig =
	resolveDisplaySettingsConfig({
		// ── Master switch ─────────────────────────────────────

		// Master toggle for the display settings panel.
		// When false, the panel is not rendered and its client JS/icons are excluded from the bundle.
		// Setting wallpaperModeSwitchable to true adds ~33 KB/page for runtime wallpaper switching.
		// Can also be overridden via env var: PUBLIC_DISPLAY_SETTINGS=true
		// Recommended: false in production, true only when previewing styles.
		enable: false,

		// ── Appearance ────────────────────────────────────────

		// Theme color picker
		themeColorSwitchable: true,

		// Post list layout switcher (list / grid)
		layoutSwitchable: true,

		// Card border and shadow toggle
		cardBorderSwitchable: true,

		// Card style follows theme color toggle
		cardFollowThemeSwitchable: true,

		// ── Wallpaper ─────────────────────────────────────────

		// Wallpaper mode switcher
		wallpaperModeSwitchable: true,

		// Fullscreen wallpaper layout switcher (classic / hero)
		fullscreenLayoutSwitchable: true,

		// Waves animation toggle
		wavesSwitchable: true,

		// Gradient transition toggle
		gradientSwitchable: true,

		// Banner title visibility toggle
		bannerTitleSwitchable: true,

		// Wallpaper carousel toggle
		bannerCarouselSwitchable: true,

		// Fullscreen/overlay sliders (false to disable all, or toggle individually)
		overlaySwitchable: {
			opacity: true,
			blur: true,
			cardOpacity: true,
		},

		// ── Effects ───────────────────────────────────────────

		// Sakura falling petals toggle
		sakuraSwitchable: true,
	});
