import type { MusicPlayerConfig } from "../types/musicConfig";

// Music player configuration
export const musicPlayerConfig: MusicPlayerConfig = {
	// Show music player entry in the navbar
	showInNavbar: true,

	// Show music player widget in the sidebar
	showInSidebar: true,

	// Source mode: "meting" (Meting API) or "local" (local playlist)
	mode: "local",

	// Default volume (0-1)
	volume: 0.7,

	// Play mode: 'list' (loop list), 'one' (repeat one), 'random' (shuffle)
	playMode: "list",

	// Enable lyrics display
	showLyrics: false,

	// Enable floating lyrics bar at the bottom
	showFloatingLyrics: true,

	// Meting API configuration
	meting: {
		// Meting API endpoint
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		// Music platform: netease, tencent, kugou, xiami, baidu
		server: "netease",
		// Resource type: song, playlist, album, search, artist
		type: "playlist",
		// Playlist/album/song ID or search keyword
		id: "10046455237",
		// Optional auth token
		auth: "",
		// Fallback API endpoints if primary fails
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// Local playlist configuration (used when mode is 'local')
	// `lrc` accepts either a path to a .lrc file or raw LRC text.
	local: {
		playlist: [
			{
				name: "Somewhere I Belong",
				artist: "Link Park",
				url: "/assets/music/Somewhere I Belong – Linkin Park.mp3",
				cover: "/assets/music/cover/Somewhere_I_Belong_Cover.jpg",
				lrc: "",
			},
		],
	},
};
