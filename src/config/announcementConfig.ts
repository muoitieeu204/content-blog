import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// Announcement title (leave empty to use i18n default)
	title: "",

	// Announcement content
	content: "Welcome to my personal blog （＾∀＾●）ﾉｼ",

	// Allow users to close the announcement
	closable: true,

	link: {
		// Enable link
		enable: true,
		// Link text
		text: "About Me",
		// Link URL
		url: "/about/",
		// Internal link (false) or external link (true)
		external: false,
	},
};
