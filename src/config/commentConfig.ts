import type { CommentConfig } from "../types/commentConfig";

export const commentConfig: CommentConfig = {
	// Comment system: none, twikoo, waline, giscus, disqus, artalk (default: none)
	type: "none",

	// Twikoo configuration
	twikoo: {
		envId: "https://twikoo.vercel.app",
		// Twikoo UI language
		lang: "zh-CN",
		// Enable post visitor count
		visitorCount: true,
		// Twikoo JS CDN URL
		jsUrl: "https://cdn.jsdelivr.net/npm/twikoo@1.7.14/dist/twikoo.min.js",
		// Custom CSS path (leave empty to disable)
		cssUrl: "/assets/css/twikoo-custom.css",
	},

	// Waline configuration
	waline: {
		// Waline server URL
		serverURL: "https://waline.vercel.app",
		// Waline UI language
		lang: "zh-CN",
		// Waline emoji packs
		emoji: [
			"https://unpkg.com/@waline/emojis@1.4.0/weibo",
			"https://unpkg.com/@waline/emojis@1.4.0/bilibili",
			"https://unpkg.com/@waline/emojis@1.4.0/bmoji",
		],
		// Login mode:
		//   'enable'  - allow anonymous comments and third-party OAuth login
		//   'force'   - require login before commenting
		//   'disable' - disable OAuth login, anonymous comments only
		login: "enable",
		// Enable post visitor count
		visitorCount: true,
	},

	// Artalk configuration
	artalk: {
		// Artalk backend API URL
		server: "https://artalk.example.com/",
		// Artalk UI language
		locale: "zh-CN",
		// Enable post visitor count
		visitorCount: true,
	},

	// Giscus configuration
	giscus: {
		// GitHub repository
		repo: "CuteLeaf/Firefly",
		// Repository ID
		repoId: "R_kgD2gfdFGd",
		// Discussion category
		category: "General",
		// Category ID
		categoryId: "DIC_kwDOKy9HOc4CegmW",
		// Page-to-discussion mapping
		mapping: "title",
		// Strict title matching
		strict: "0",
		// Enable reactions
		reactionsEnabled: "1",
		// Emit discussion metadata
		emitMetadata: "1",
		// Comment input box position
		inputPosition: "top",
		// Giscus UI language
		lang: "zh-CN",
		// Loading mode
		loading: "lazy",
	},

	// Disqus configuration
	disqus: {
		// Disqus shortname
		shortname: "firefly",
	},
};
