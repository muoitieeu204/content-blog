import type { MermaidConfig } from "../types/mermaidConfig";

/**
 * Mermaid diagram rendering configuration
 *
 * Uses merman at build time to render mermaid code blocks as static SVGs
 * with automatic light/dark theme switching via CSS.
 *
 * @see https://github.com/Latias94/merman
 */
export const mermaidConfig: MermaidConfig = {
	/**
	 * Light mode theme.
	 * Options: editor, gruvbox, ayu, brutalist, spotless, ghibli, paper-cut, carbon-copy, pop-art.
	 */
	lightTheme: "editor",

	/**
	 * Dark mode theme.
	 * Options: editor, gruvbox, ayu, one-dark, cyberpunk.
	 */
	darkTheme: "editor",
};
