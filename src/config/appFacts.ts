/**
 * Public product facts used across visible copy, metadata, and structured data.
 * Update this file when a store listing or product limit changes.
 */
export const appFacts = {
	appStoreAppId: 6758291951,
	appStoreUrl: "https://apps.apple.com/app/id6758291951",
	macAppStoreUrl: "https://apps.apple.com/app/id6758291951?platform=mac",
	macLayoutCount: 67,
	googlePlayUrl: "https://play.google.com/store/apps/details?id=com.nightonke.android.splitscreenplayer",
	maxVideos: 36,
	layoutCount: 144,
	// US storefront snapshots (App Store and Google Play).
	ratingsRegion: "US",
	ratingsAsOf: "2026-12-15",
	rating: {
		score: 4.7,
		count: 62,
	},
	googlePlayRating: {
		score: 4.6,
		reviewCount: 55,
	},
	ageRating: "16+",
	version: "1.0.36",
	minimumOS: "15.0",
	releaseDateISO: "2026-12-15",
	releaseDateLabel: "December 15, 2026",
} as const;
