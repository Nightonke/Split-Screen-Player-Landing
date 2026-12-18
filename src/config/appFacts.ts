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
	// App Store Connect (iOS, all territories) and Play Console (default rating).
	// count includes all ratings. reviewCount counts written reviews only.
	ratingsAsOf: "2026-12-18",
	rating: {
		score: 4.9,
		count: 215,
		reviewCount: 115,
	},
	googlePlayRating: {
		score: 4.6,
		count: 57,
		reviewCount: 36,
	},
	ageRating: "16+",
	version: "1.0.36",
	minimumOS: "15.0",
	releaseDateISO: "2026-12-15",
	releaseDateLabel: "December 15, 2026",
} as const;
