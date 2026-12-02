import type { PlantUMLConfig } from "../types/plantumlConfig";

/**
 * PlantUML diagram rendering configuration
 *
 * Controls build-time encoding and client-side rendering of `plantuml` code blocks.
 * Supports light/dark themes and self-hosted PlantUML servers.
 *
 * @see https://plantuml.com/theme
 * @see https://plantuml.com/server
 */
export const plantumlConfig: PlantUMLConfig = {
	/**
	 * Enable PlantUML rendering.
	 * When false, `plantuml` code blocks fall back to standard Expressive Code highlighting.
	 */
	enable: true,

	/**
	 * PlantUML server URL (trailing slash optional).
	 * Uses the public server by default; deploy a self-hosted server for sensitive diagrams.
	 */
	server: "https://www.plantuml.com/plantuml",

	/**
	 * Theme injected into PlantUML source in light mode (`!theme <name>`).
	 * Leave empty for the default PlantUML appearance.
	 */
	lightTheme: "",

	/**
	 * Theme injected into PlantUML source in dark mode (`!theme <name>`).
	 * Leave empty for no theme; defaults to `cyborg`.
	 */
	darkTheme: "cyborg",
};
