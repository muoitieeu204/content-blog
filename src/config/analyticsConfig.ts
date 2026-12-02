import type { AnalyticsConfig } from "../types/analyticsConfig";

export const analyticsConfig: AnalyticsConfig = {
	// Google Analytics ID
	googleAnalyticsId: "",
	// Microsoft Clarity ID
	microsoftClarityId: "",
	// Umami analytics configuration
	umamiAnalytics: {
		// Umami Website ID
		websiteId: "",
		// Umami script URL (supports self-hosted instances)
		scriptUrl: "https://cloud.umami.is/script.js",
		// Umami session replay script URL (supports self-hosted instances)
		replaysScriptUrl: "https://cloud.umami.is/recorder.js",
		// Track outbound link clicks
		trackOutboundLinks: true,
		// Collect browser Web Vitals performance metrics
		collectWebVitals: false,
		// Session replay configuration
		replays: {
			// Enable session replay
			enabled: false,
			// Session sampling rate, 0-1 (e.g. 0.15 records 15% of sessions)
			sampleRate: 0.15,
			// Privacy mask level: "moderate" masks all inputs; "strict" also masks all page text
			maskLevel: "moderate",
			// Max duration per recording (ms)
			maxDuration: 300000,
			// CSS selector for elements to exclude from recording, e.g. ".sensitive-widget"
			blockSelector: "",
		},
	},
	// 51la analytics configuration
	la51Analytics: {
		// 51la ID
		Id: "",
		// Custom SDK JS URL (leave empty for default)
		sdkUrl: "",
		// Data separation key for multiple IDs (leave empty to use Id)
		ck: "",
		// Enable automatic event tracking
		autoTrack: false,
		// Hash routing mode (project uses History API, keep false)
		hashMode: false,
		// Enable screen recording
		screenRecord: true,
	},
};
