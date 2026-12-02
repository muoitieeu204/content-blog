import type { Live2DWidgetConfig, SpineModelConfig } from "../types/pioConfig";

// Spine mascot configuration
export const spineModelConfig: SpineModelConfig = {
	// Enable Spine mascot
	enable: false,

	// Spine model settings
	model: {
		// Spine model file path
		path: "/pio/models/spine/firefly/1310.json",
		// Model scale
		scale: 1.0,
		// X offset
		x: 0,
		// Y offset
		y: 0,
	},

	// Position settings
	position: {
		// Corner: bottom-left, bottom-right, top-left, top-right (bottom-right may overlap back-to-top button)
		corner: "bottom-left",
		// Horizontal offset (px)
		offsetX: 0,
		// Vertical offset (px)
		offsetY: 0,
	},

	// Container size
	size: {
		// Width (px)
		width: 135,
		// Height (px)
		height: 165,
	},

	// Interaction settings
	interactive: {
		// Enable click interaction
		enabled: true,
		// Random animations played on click
		clickAnimations: [
			"emoji_0",
			"emoji_1",
			"emoji_2",
			"emoji_3",
			"emoji_4",
			"emoji_5",
		],
		// Random messages shown on click
		clickMessages: [
			"Hi there! ✨",
			"Have a great day! 🌟",
			"Remember to take a break~",
			"Got anything on your mind? 💫",
			"Let's explore something new! 🚀",
			"Hope this site brings you something useful! 💖",
		],
		// Message display duration (ms)
		messageDisplayTime: 3000,
		// Idle animations list
		idleAnimations: ["idle", "emoji_0", "emoji_1", "emoji_3", "emoji_4"],
		// Idle animation switch interval (ms)
		idleInterval: 8000,
	},

	// Responsive settings
	responsive: {
		// Hide on mobile
		hideOnMobile: true,
		// Mobile breakpoint (px)
		mobileBreakpoint: 768,
	},

	// z-index layer
	zIndex: 1000,

	// Opacity
	opacity: 1.0,
};

// Live2D mascot configuration (uses l2d-widget: https://l2d-widget.hacxy.cn)
export const live2dWidgetConfig: Live2DWidgetConfig = {
	// Enable Live2D mascot
	enable: false,
	// Model list (supports single or multiple models)
	model: [
		{
			// Local Live2D model path
			path: "/pio/models/live2d/snow_miku/model.json",
			// Audio volume (0-1, 0 = muted)
			volume: 0,
			// Model scale
			scale: 1,
			// X offset (-2 to 2, positive = right)
			x: 0,
			// Y offset (-2 to 2, positive = up)
			y: 0,
		},
		{
			// Remote model URL
			path: "https://model.hacxy.cn/cat-black/model.json",
			volume: 0,
			scale: 1,
			x: 0,
			y: 0,
		},
	],
	// Position: bottom-left or bottom-right
	position: "bottom-left" as const,
	// Canvas size (px)
	size: { width: 200, height: 200 },
	// Primary color for menu and status bar
	primaryColor: "var(--l2d-msg-bg)",
	// Transition duration (ms)
	transitionDuration: 1500,
	// Transition type
	transitionType: "slide" as const,
	// Menu configuration
	menus: {
		// Custom menu items
		items: [
			{
				icon: "mdi:home",
				label: "Home",
				action: "home",
			},
			{
				icon: "mdi:arrow-up",
				label: "Back to Top",
				action: "scrollToTop",
			},
			{
				icon: "mdi:bed",
				label: "Sleep",
				action: "sleep",
			},
			{
				icon: "mdi:swap-horizontal",
				label: "Switch Model",
				action: "switchModel",
			},
			{
				icon: "mdi:github",
				label: "GitHub",
				action: "github",
			},
		],
		// Menu alignment
		align: "right" as const,
	},
	// Tooltip bubble configuration
	tips: {
		// Enable tooltip bubbles
		enable: true,
		// Initial welcome messages
		welcomeMessage: ["Hi there!", "Welcome to my site!"],
		// Rotating tip messages
		messages: [
			"Need any help?",
			"Nice weather today!",
			"Remember to take a break!",
		],
		// Display duration (ms)
		duration: 3000,
		// Rotation interval (ms)
		interval: 6000,
		// Position offset (px, relative to top-center of model)
		offset: {
			x: 0, // Positive = right, negative = left
			y: 0, // Positive = down, negative = up
		},
	},
	// Responsive settings
	responsive: {
		// Hide on mobile
		hideOnMobile: true,
		// Mobile breakpoint (px)
		mobileBreakpoint: 768,
	},
};
