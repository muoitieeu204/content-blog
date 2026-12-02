import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// Avatar image path (supports 3 formats):
	// 1. public/ directory (starts with "/", unoptimized): "/assets/images/avatar.webp"
	// 2. src/ directory (no leading "/", auto-optimized, recommended): "assets/images/avatar.webp"
	// 3. Remote URL: "https://example.com/avatar.jpg"
	avatar: "assets/images/Monkey-Selfie.webp",

	// Display name
	name: "Phạm Văn Học",

	// Short bio
	bio: "Professional chill-life enjoyer   ╰(*°▽°*)╯",

	// Social links
	// Pre-installed icon sets: fa7-brands, fa7-regular, fa7-solid, material-symbols, simple-icons
	// Browse icons at https://icones.js.org/ (install extra sets via `pnpm add @iconify-json/<icon-set-name>`)
	// showName: true displays both icon and name; false displays icon only
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/muoitieeu204",
			showName: false,
		},
		{
			name: "Email",
			icon: "fa7-solid:envelope",
			url: "mailto:keepitprivate@example.com",
			showName: false,
		},
		{
			name: "RSS",
			icon: "fa7-solid:rss",
			url: "/rss/",
			showName: false,
		},
		{
			name: "Atom",
			icon: "fa7-solid:atom",
			url: "/atom/",
			showName: false,
		},
	],
};
