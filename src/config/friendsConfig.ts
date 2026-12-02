import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// Custom content below the friends list can be edited in src/content/spec/friends.mdx

// Friends page configuration
export const friendsPageConfig: FriendsPageConfig = {
	// Page title (leave empty to use i18n translation)
	title: "",

	// Page description (leave empty to use i18n translation)
	description: "",

	// Show custom content from friends.mdx at the bottom
	showCustomContent: true,

	// Show comments section (requires commentConfig.ts to be enabled)
	showComment: true,

	// Randomize friend link order on each build (ignores weight when true)
	randomizeSort: false,
};

// Friend links
export const friendsConfig: FriendLink[] = [
	// Add your friend links here:
	// {
	// 	title: "Friend Name",
	// 	imgurl: "https://example.com/avatar.png",
	// 	desc: "Short description",
	// 	siteurl: "https://example.com",
	// 	tags: ["Blog"],
	// 	weight: 10,
	// 	enabled: true,
	// },
];

// Return enabled friend links sorted by weight (or randomized)
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
