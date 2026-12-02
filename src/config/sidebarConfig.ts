import type { SidebarLayoutConfig } from "../types/sidebarConfig";

/**
 * Sidebar layout configuration
 */
export const sidebarLayoutConfig: SidebarLayoutConfig = {
	// Enable sidebar
	enable: true,

	// Sidebar position:
	//   left: left sidebar only
	//   right: right sidebar only
	//   both: both sidebars above 1280px; 769-1279px uses tabletSidebar
	position: "both",

	// Which sidebar to show on tablet (769-1279px) when position is "both"
	tabletSidebar: "left",

	// Hide sidebar on post detail pages
	hideSidebarOnPostPage: false,

	// Content column width ratio (0-1) when no sidebar is present on the page
	noSidebarContentWidth: 0.6,

	// Left sidebar widgets (rendered in array order; "top" renders before "sticky")
	leftComponents: [
		{
			type: "profile",
			enable: true,
			position: "top",
			showOnPostPage: true,
		},
		{
			type: "announcement",
			enable: true,
			position: "top",
			showOnPostPage: true,
		},
		{
			type: "music",
			enable: true,
			position: "top",
			showOnPostPage: true,
		},
		{
			type: "categories",
			enable: true,
			position: "sticky",
			showOnPostPage: true,
			specificConfig: {
				// Auto-collapse when category count exceeds threshold
				collapseThreshold: 5,
			},
		},
		{
			type: "tags",
			enable: true,
			position: "sticky",
			showOnPostPage: true,
			specificConfig: {
				// Auto-collapse when tag count exceeds threshold
				collapseThreshold: 10,
			},
		},
	],

	// Right sidebar widgets
	rightComponents: [
		{
			type: "dynamic",
			enable: true,
			position: "top",
			showOnPostPage: true,
			specificConfig: {
				dynamic: {
					// Max number of recent moments to display
					limit: 2,
				},
			},
		},
		{
			type: "stats",
			enable: true,
			position: "top",
			showOnPostPage: false,
		},
		{
			type: "siteInfo",
			enable: true,
			position: "top",
			showOnPostPage: false,
			specificConfig: {
				siteInfo: {
					// Fallback label when build platform is unknown
					unknownBuildPlatform: "Unknown CI",
				},
			},
		},
		{
			type: "calendar",
			enable: true,
			showTitle: false,
			position: "sticky",
			showOnPostPage: false,
			specificConfig: {
				calendar: {
					// Show annual post heatmap
					showHeatmap: true,
				},
			},
		},
		{
			// Sidebar Table of Contents (shown on post pages only)
			type: "sidebarToc",
			enable: true,
			position: "sticky",
			showOnPostPage: true,
			hideOnNonPostPage: true,
		},
		{
			// Advertisement banner widget 1
			type: "advertisement",
			enable: false,
			showTitle: false,
			position: "sticky",
			showOnPostPage: true,
			specificConfig: {
				ad: {
					image: {
						src: "/assets/images/ad/ad1.webp",
						alt: "Banner",
						link: "https://haoka.lot-ml.com/plugreg.html?agentid=1423316",
						external: true,
					},
					closable: false,
					// Max display count (-1 for unlimited)
					displayCount: -1,
					padding: {
						all: "1rem",
					},
				},
			},
		},
		{
			// Advertisement banner widget 2
			type: "advertisement",
			enable: false,
			position: "sticky",
			showOnPostPage: true,
			specificConfig: {
				ad: {
					title: "Support",
					content:
						"If you find this site helpful, consider supporting my work!",
					link: {
						text: "Support",
						url: "about/",
						external: false,
					},
					closable: false,
					displayCount: -1,
				},
			},
		},
	],

	// Mobile bottom widgets (shown only on <768px screens)
	mobileBottomComponents: [
		{
			type: "profile",
			enable: true,
			showOnPostPage: true,
		},
		{
			type: "announcement",
			enable: true,
			showOnPostPage: true,
		},
		{
			type: "categories",
			enable: true,
			showOnPostPage: true,
			specificConfig: {
				collapseThreshold: 5,
			},
		},
		{
			type: "tags",
			enable: true,
			showOnPostPage: true,
			specificConfig: {
				collapseThreshold: 10,
			},
		},
		{
			type: "dynamic",
			enable: true,
			showOnPostPage: true,
			specificConfig: {
				dynamic: {
					limit: 2,
				},
			},
		},
		{
			type: "stats",
			enable: true,
			showOnPostPage: true,
		},
		{
			type: "siteInfo",
			enable: true,
			showOnPostPage: true,
			specificConfig: {
				siteInfo: {
					unknownBuildPlatform: "Unknown CI",
				},
			},
		},
	],
};
