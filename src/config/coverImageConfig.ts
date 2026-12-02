import type { CoverImageConfig } from "../types/coverImageConfig";

/**
 * Post cover image configuration
 *
 * enableInPost - Show cover image on post detail pages
 * enableInPostOverlay - Overlay title and metadata on top of the cover image
 * showLoading - Show loading spinner instead of LQIP placeholder
 *
 * Random cover image usage:
 * 1. Set `image: "api"` in a post's frontmatter
 * 2. Configured APIs are tried in order; falls back to LQIP + error hint if all fail
 *
 * // Example post frontmatter:
 * ---
 * title: Post Title
 * image: "api"
 * ---
 */
export const coverImageConfig: CoverImageConfig = {
	// Show cover image on post detail pages
	enableInPost: true,

	// Overlay title and metadata on the cover image
	enableInPostOverlay: false,

	// Show loading spinner (replaces LQIP placeholder)
	showLoading: false,

	randomCoverImage: {
		// Enable random cover image APIs
		enable: false,
		// Cover image API list
		apis: [
			"https://t.alcy.cc/pc",
			"https://www.dmoe.cc/random.php",
			"https://uapis.cn/api/v1/random/image?category=acg&type=pc",
		],
	},
};
