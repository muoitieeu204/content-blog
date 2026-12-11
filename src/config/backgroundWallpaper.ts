import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";

export const backgroundWallpaper: BackgroundWallpaperConfig = {
	// Wallpaper mode: "banner" | "fullscreen" | "overlay" | "none"
	mode: "overlay",
	// Enable background video player button in the navbar
	playerEnable: false,
	/**
	 * Background image configuration
	 * Supports 3 path formats:
	 * 1. public/ directory (starts with "/", unoptimized): "/assets/images/banner.avif"
	 * 2. src/ directory (no leading "/", auto-optimized, recommended): "assets/images/banner.avif"
	 * 3. Remote URL: "https://example.com/banner.jpg"
	 *
	 * Use a string for a single image/API, or an array of images to pick one randomly on page load.
	 */
	src: {
		// Desktop background image(s)
		desktop: [
			"assets/images/DesktopWallpaper/wallhaven-xew6xd.png",
			"assets/images/DesktopWallpaper/2026_10_05_19_23_58_IMG_0374.jpg",
			"assets/images/DesktopWallpaper/wallhaven-mlr3x1.png",
			"assets/images/DesktopWallpaper/2026_10_02_19_34_36_IMG_0334_EDIT.jpg",
			"assets/images/DesktopWallpaper/wallhaven-3qgq66.jpg",
			"assets/images/DesktopWallpaper/2026_08_02_16_46_27_IMG_0173.jpg",
		],
		// Mobile background image(s)
		mobile: [
			"assets/images/MobileWallpaper/m1.avif",
			"assets/images/MobileWallpaper/m2.avif",
			"assets/images/MobileWallpaper/m3.avif",
			"assets/images/MobileWallpaper/m4.avif",
			"assets/images/MobileWallpaper/m5.avif",
			"assets/images/MobileWallpaper/m6.avif",
		],
		// Background video URL (string or array; local videos go in public/assets/videos/)
		playerUrl: "https://bed.twoleaf.cn/file/1785658612716_firefly.mp4",
	},
	// Shared settings for banner and fullscreen modes
	common: {
		// Dim overlay opacity (0-1, higher = darker)
		dimOpacity: 0.2,
		// Video playback mode when playerUrl is an array: "order" | "random"
		playerMode: "random",
		// Home banner text
		homeText: {
			// Enable home banner text
			enable: true,
			// Main title
			title: "Lovely firefly!",
			// Main title font size
			titleSize: "4.5rem",
			// Subtitle(s)
			subtitle: [
				"In Reddened Chrysalis, I Once Rest",
				"From Shattered Sky, I Free Fall",
				"Amidst Silenced Stars, I Deep Sleep",
				"Upon Lighted Fyrefly, I Soon Gaze",
				"From Undreamt Night, I Thence Shine",
				"In Finalized Morrow, I Full Bloom",
			],
			// Subtitle font size
			subtitleSize: "1.5rem",
			typewriter: {
				// Enable typewriter effect (cycles through subtitles when true; random single subtitle when false)
				enable: true,
				// Typing speed (ms)
				speed: 100,
				// Deleting speed (ms)
				deleteSpeed: 50,
				// Pause after full text (ms)
				pauseTime: 2000,
			},
			// Show social/action links below the banner title
			linksEnable: true,
			// Banner links (Iconify icon format)
			links: [
				{
					name: "GitHub",
					icon: "fa7-brands:github",
					url: "https://github.com/CuteLeaf/Firefly",
					showName: true,
				},
				{
					name: "Email",
					icon: "fa7-solid:envelope",
					url: "mailto:xiaye@msn.com",
				},
				{
					name: "Sponsor",
					icon: "material-symbols:favorite",
					url: "https://blog.cuteleaf.cn/sponsor/",
				},
				{
					name: "RSS",
					icon: "fa7-solid:rss",
					url: "/rss/",
				},
			],
		},
		// Wallpaper carousel (only applies when multiple images are configured)
		carousel: {
			// Enable automatic wallpaper carousel (false = random single image on refresh)
			enable: false,
			// Switch interval (ms)
			interval: 5000,
			// Transition effect: 'fade' | 'zoom' | 'slide' | 'kenburns'
			transitionEffect: "zoom",
		},
		// Waves animation at the bottom of the banner
		waves: {
			enable: {
				// Enable on desktop
				desktop: true,
				// Enable on mobile
				mobile: true,
			},
		},
		// Smooth gradient transition (auto-enabled when waves are off)
		gradient: {
			enable: {
				// Enable on desktop
				desktop: true,
				// Enable on mobile
				mobile: true,
			},
			// Gradient height
			height: "10%",
		},
	},
	// Banner mode settings
	banner: {
		// CSS object-position (e.g. 'center', 'top', 'bottom', '0% 20%')
		position: "0% 20%",
		// Post banner info: "description" | "meta" (date, word count, reading time)
		postInfo: {
			mode: "description",
		},
		// Navbar settings
		navbar: {
			// Transparency mode: "semi" | "semifull" | "none"
			transparentMode: "semi",
			// Backdrop blur radius (0 disables navbar blur)
			blur: 12,
		},
	},
	// Overlay mode settings
	overlay: {
		// z-index layer
		zIndex: -1,
		// Wallpaper opacity
		opacity: 0.8,
		// Background blur radius
		blur: 10,
		// Card opacity (0-1, lower = more transparent)
		cardOpacity: 0.6,
	},
	// Fullscreen mode settings (reuses overlay.blur, overlay.cardOpacity, overlay.zIndex)
	fullscreen: {
		// Layout mode: "classic" | "hero"
		layout: "classic",
		// CSS object-position
		position: "center",
		// Navbar settings for fullscreen mode
		navbar: {
			// Transparency mode: "semi" | "semifull"
			transparentMode: "semifull",
			// Backdrop blur radius
			blur: 12,
		},
		// Gradually blur wallpaper on scroll (from 0 to overlay.blur)
		blurRamp: {
			enable: {
				// Enable on desktop
				desktop: true,
				// Enable on mobile
				mobile: true,
			},
		},
	},
};
