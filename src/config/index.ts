// Config index - central re-export for all configuration modules

import type { NavbarMode } from "../types/siteConfig";
import { siteConfig } from "./siteConfig"; // Site config (used to derive navbarMode)

/** Resolve navbar mode: prefers navbarMode, falls back to legacy stickyNavbar (true -> fixed, false -> static) */
export function resolveNavbarMode(navbar: {
	navbarMode?: NavbarMode;
	stickyNavbar?: boolean;
}): NavbarMode {
	if (navbar.navbarMode) return navbar.navbarMode;
	return navbar.stickyNavbar === false ? "static" : "fixed";
}

/** Resolved navbar mode for consumers */
export const navbarMode: NavbarMode = resolveNavbarMode(siteConfig.navbar);

// Type exports
export type {
	AdConfig,
	AnalyticsConfig,
	AnnouncementConfig,
	BackgroundWallpaperConfig,
	BooknavFaviconConfig,
	BooknavGroup,
	BooknavItem,
	BooknavPageConfig,
	CommentConfig,
	CoverImageConfig,
	DisplaySettingsConfig,
	DynamicConfig,
	ExpressiveCodeConfig,
	GalleryAlbum,
	GalleryConfig,
	LicenseConfig,
	MermaidConfig,
	MusicPlayerConfig,
	NavBarConfig,
	PlantUMLConfig,
	ProfileConfig,
	SakuraConfig,
	SidebarLayoutConfig,
	SiteConfig,
	SponsorConfig,
	SponsorItem,
	SponsorMethod,
	WidgetComponentConfig,
	WidgetComponentType,
	WidgetSpecificConfig,
} from "../types/config";
export type {
	BuiltinFontProvider,
	CustomFontProvider,
	FontDefinition,
	FontSelectionConfig,
} from "../types/fontConfig"; // Font type definitions
export { analyticsConfig } from "./analyticsConfig"; // Analytics
export { announcementConfig } from "./announcementConfig"; // Announcements
// Appearance
export { backgroundWallpaper } from "./backgroundWallpaper"; // Background wallpaper
export { booknavConfig, booknavPageConfig } from "./booknavConfig"; // Bookmarks
// Features
export { commentConfig } from "./commentConfig"; // Comments
export { coverImageConfig } from "./coverImageConfig"; // Post cover images
export { displaySettingsConfig } from "./displaySettingsConfig"; // Display settings panel
export { dynamicConfig } from "./dynamicConfig"; // Moments / dynamic page
export { sakuraConfig } from "./effectsConfig"; // Visual effects (sakura, etc.)
export { expressiveCodeConfig } from "./expressiveCodeConfig"; // Code highlighting
export { fontConfig, fontsList } from "./fontConfig"; // Fonts
export { friendsPageConfig, getEnabledFriends } from "./friendsConfig"; // Friend links
export { galleryConfig } from "./galleryConfig"; // Gallery
export { licenseConfig } from "./licenseConfig"; // License
// Components
export { mermaidConfig } from "./mermaidConfig"; // Mermaid diagrams
export { musicPlayerConfig } from "./musicConfig"; // Music player
export { navBarConfig, navBarSearchConfig } from "./navBarConfig"; // Navbar & search
export { live2dWidgetConfig, spineModelConfig } from "./pioConfig"; // Mascot widget
export { plantumlConfig } from "./plantumlConfig"; // PlantUML diagrams
export { profileConfig } from "./profileConfig"; // User profile
// Layout
export { sidebarLayoutConfig } from "./sidebarConfig"; // Sidebar layout
// Core
export { siteConfig } from "./siteConfig"; // Core site settings
export { sponsorConfig } from "./sponsorConfig"; // Sponsor / donations
