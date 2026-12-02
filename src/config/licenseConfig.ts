import type { LicenseConfig } from "../types/licenseConfig";

export const licenseConfig: LicenseConfig = {
	// Show license info at the top of posts
	enable: true,

	// License name and URL
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",

	// Optional custom iconify icon name (leave empty to auto-match by license name):
	//   CC BY / CC BY-SA / CC BY-NC / CC BY-NC-SA / CC BY-ND / CC BY-NC-ND -> fa7-brands:creative-commons
	//   CC0 1.0 -> fa7-brands:creative-commons-zero
	//   Public Domain -> fa7-brands:creative-commons-pd
	//   MIT / Apache / BSD / ISC / MPL / GPL / LGPL / AGPL / MulanPSL / Unlicense -> fa7-brands:osi
	//   Others (All Rights Reserved, WTFPL, etc.) -> fa7-regular:copyright
	icon: "",
};
