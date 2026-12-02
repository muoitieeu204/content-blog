import type { SakuraConfig } from "../types/effectsConfig";

// Effects configuration

export const sakuraConfig: SakuraConfig = {
	// Enable falling sakura petals effect
	enable: false,

	// Number of petals
	sakuraNum: 21,

	// Loop limit (-1 for infinite)
	limitTimes: -1,

	// Petal size multiplier
	size: {
		// Minimum size multiplier
		min: 0.5,
		// Maximum size multiplier
		max: 1.1,
	},

	// Petal opacity
	opacity: {
		// Minimum opacity
		min: 0.3,
		// Maximum opacity
		max: 0.9,
	},

	// Petal movement speed
	speed: {
		// Horizontal speed
		horizontal: {
			min: -1.7,
			max: -1.2,
		},
		// Vertical speed
		vertical: {
			min: 1.5,
			max: 2.2,
		},
		// Rotation speed
		rotation: 0.03,
		// Fade-out speed (should not exceed minimum opacity)
		fadeSpeed: 0.03,
	},

	// z-index layer
	zIndex: 100,
};
