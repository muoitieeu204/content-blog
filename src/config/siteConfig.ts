import type { SiteConfig } from "@/types/siteConfig";
import { resolvePageToggles } from "../utils/page-toggle-utils";
import { resolveSiteLang } from "../utils/site-config-utils";

// Site language: 'zh_CN' | 'zh_TW' | 'en' | 'ja' | 'ru' | 'ko' | 'es'
const SITE_LANG = resolveSiteLang("en");

// Page toggles - setting a page to false returns 404 and hides its navbar link
const pages = resolvePageToggles({
	// ── Social ─────────────────────────────────────────
	friends: true,
	guestbook: true,

	// ── My ─────────────────────────────────────────────
	dynamic: true,
	projects: true,
	gallery: true,
	booknav: true,
	bilibili: false,
	bangumi: false,
	vndb: false,
	mal: false,

	// ── About ──────────────────────────────────────────
	sponsor: true,
});

export const siteConfig: SiteConfig = {
	// Site title
	title: "My Blog",

	// Site subtitle
	subtitle: "Personal Blog & About Me",

	// Site URL (used for canonical links, sitemap, RSS)
	site_url: "https://muoitieeu204.github.io",

	// Site description
	description:
		"A personal blog and about me website built with Astro and Firefly.",

	// Site keywords
	keywords: [
		"Blog",
		"Personal Website",
		"About Me",
		"Astro",
	],

	// Theme color
	themeColor: {
		// Default hue (0-360), e.g. red: 0, cyan: 200, blue: 250, pink: 345
		hue: 205	,
		// Default color mode: "light" | "dark" | "system"
		defaultMode: "system",
	},

	// Page container width (rem)
	pageWidth: 100,

	// Card styling
	card: {
		// Enable card borders and shadows
		border: false,
		// Tint cards with the theme color
		followTheme: false,
	},

	// Favicon (include a PNG favicon if generateOgImages is enabled)
	favicon: [
		{
			src: "/favicon/firefly-32.png",
		},
	],

	// Navbar configuration
	navbar: {
		// Navbar logo: "icon" | "image" | "url" (supports optional valueDark for dark mode)
		logo: {
			type: "image",
			value: "assets/images/logo/firefly-light.png",
			valueDark: "assets/images/logo/firefly-dark.png",
			alt: "🍀",
		},
		// Navbar title
		title: "My Blog",
		// Full-width navbar
		widthFull: false,
		// Menu alignment: "left" | "center"
		menuAlign: "center",
		// Tint navbar icon and title with theme color
		followTheme: false,
		// Navbar mode: "static" | "fixed" | "dynamic" (hides on scroll down, shows on scroll up)
		navbarMode: "dynamic",
	},

	// Site launch date (used to calculate Running Days)
	siteStartDate: "2026-12-02",

	// IANA timezone string for formatting build dates (e.g. "Asia/Shanghai", "UTC")
	timezone: "Asia/Shanghai",

	// Show category quick-filter bar on home and archive pages
	categoryBar: true,

	// Category bar button style: "pill" | "rectangle"
	categoryStyle: "rectangle",

	// Tag style: "pill" | "pill-gray" | "rectangle"
	tagStyle: "pill",

	// Collapse older years on the archive page
	foldArticle: true,

	// ── Post List Layout ───────────────────────────────
	postListLayout: {
		// Default layout: "list" | "grid"
		defaultMode: "list",
		// Mobile default layout (inherits defaultMode if unset)
		mobileDefaultMode: "grid",
		// Cover position in list mode: "right" | "left"
		coverPosition: "right",
		// Max description lines (0 = no truncation)
		descriptionLines: 2,
		// Show icons next to stats and publish date
		showStatsIcons: true,
		// Tag placement on post cards: "meta" | "bottom"
		tagsPosition: "bottom",
		// Bottom tag style when tagsPosition is "bottom": "chip" | "text"
		tagsBottomStyle: "chip",
		// PostMeta visibility controls
		meta: {
			showPublished: true,
			showCategory: true,
			showTags: true,
			tagCount: 3, // 0 = unlimited
			showWords: false,
			showReadingTime: false,
		},
		// PostStats visibility controls (hidden when tagsPosition is "bottom")
		stats: {
			showPublished: true,
			showWords: true,
			showReadingTime: true,
		},
		// Grid layout options
		grid: {
			masonry: false,
			columnWidth: 320,
			coverFullWidth: false,
		},
	},

	// Pagination
	pagination: {
		postsPerPage: 10,
	},

	// ── Post Page Settings ─────────────────────────────
	post: {
		// Admonitions/callouts theme (restart dev server after changing): 'github' | 'obsidian' | 'vitepress' | 'docusaurus'
		rehypeCallouts: {
			theme: "github",
			// Support Python-Markdown admonition syntax (!!! and ???); best with 'obsidian' theme
			enablePythonMarkdownAdmonitions: false,
		},
		// Show "Last Modified" notice on older posts
		showLastModified: true,
		// Days before a post is considered outdated
		outdatedThreshold: 30,
		// Show share buttons
		share: true,
		// Show previous/next post navigation
		postNavigation: true,
		// Show related posts
		relatedPosts: true,
		// Show random posts
		randomPosts: true,
		// Generate OpenGraph images at build time (slow; consider disabling during local debugging)
		generateOgImages: true,
		// Immersive reading mode
		immersiveReading: {
			enable: true,
			defaultOn: false,
			tocEnabled: true,
			tocPosition: "left",
		},
	},

	// ── Bilibili ───────────────────────────────────────
	bilibili: {
		uid: "38932988",
	},

	// ── Bangumi ────────────────────────────────────────
	bangumi: {
		userId: "1143164",
		// Data mode: "static" (build-time) | "dynamic" (client-side live fetch)
		mode: "dynamic",
		apiUrl: "https://api.bangumi.pro",
		subjectBaseUrl: "https://api.bangumi.pro/subject/",
		// Category display order: "anime" | "book" | "music" | "game"
		categoryOrder: ["anime", "book", "music", "game"],
		// NSFW handling: "off" | "blur" | "hide"
		nsfw: "hide",
	},

	// ── VNDB ───────────────────────────────────────────
	vndb: {
		userId: "u358128",
		// Data mode: "static" | "dynamic"
		mode: "static",
		// Download and compress covers to public/vndb-covers at build time
		downloadCovers: false,
		apiUrl: "https://api.vndb.org/kana",
		vnBaseUrl: "https://vndb.org/",
		// Private list token (static mode only; never commit real tokens)
		apiToken: "",
		// NSFW handling: "off" | "blur" | "hide"
		nsfw: "hide",
	},

	// ── MyAnimeList ────────────────────────────────────
	mal: {
		// Public MyAnimeList username
		username: "cuteleaf",
		// MAL Client ID (from https://myanimelist.net/apiconfig)
		clientId: "	0ef34371450f9c6c809deaadec6aa8f3",
		apiUrl: "https://api.myanimelist.net/v2",
		animeBaseUrl: "https://myanimelist.net/anime/",
		mangaBaseUrl: "https://myanimelist.net/manga/",
		// NSFW handling: "off" | "blur" | "hide"
		nsfw: "hide",
	},

	// ── Image Optimization ─────────────────────────────
	// Only applies to images in src/ (https://docs.astro.build/en/guides/images/)
	imageOptimization: {
		// Output format: "avif" | "webp" | "both"
		formats: "webp",
		// Compression quality (1-100, recommended 70-85)
		quality: 85,
		// Domains to add referrerpolicy="no-referrer" (supports * wildcards)
		noReferrerDomains: [
			"*.hdslb.com",
			"*.bilibili.com",
			"*.myanimelist.net",
			"*.vndb.org",
		],
	},

	// ── RSS / Atom Feed ────────────────────────────────
	feed: {
		// "full" (full post content) | "summary" (description only)
		contentMode: "full",
	},

	lang: SITE_LANG,
	pages,
};
