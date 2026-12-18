import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const factsSource = fs.readFileSync(
	path.join(root, "src/config/appFacts.ts"),
	"utf8",
);

const readNumber = (name, source = factsSource) => {
	const match = source.match(new RegExp(`${name}:\\s*(\\d+(?:\\.\\d+)?)`));
	if (!match) throw new Error(`Missing ${name} in src/config/appFacts.ts`);
	return Number(match[1]);
};

const layoutCount = readNumber("layoutCount");
const maxVideos = readNumber("maxVideos");
const readRating = (key) => {
	const block = factsSource.match(new RegExp(`\\b${key}:\\s*\\{([^}]+)\\}`))?.[1];
	if (!block) throw new Error(`Missing ${key} in src/config/appFacts.ts`);
	const count = readNumber("count", block);
	const reviews = readNumber("reviewCount", block);
	if (reviews > count) throw new Error(`${key}: more written reviews than ratings`);
	return `${readNumber("score", block)} / ${count} ratings, ${reviews} written reviews`;
};
const appleRating = readRating("rating");
const playRating = readRating("googlePlayRating");
const version = factsSource.match(/version:\s*"([^"]+)"/)?.[1];
const updated = factsSource.match(/releaseDateLabel:\s*"([^"]+)"/)?.[1];

const contentFiles = [
	"README.md",
	"public/manifest.json",
	"src/config/site.ts",
	"src/i18n/content.ts",
	"src/i18n/featureDetails.ts",
	"src/i18n/guides.ts",
	"src/i18n/marketing.ts",
];

const inconsistentLayouts = [];
for (const relativePath of contentFiles) {
	const source = fs.readFileSync(path.join(root, relativePath), "utf8");
	const pattern = /(\d{3})\s*(?:built-in\s+)?(?:layouts|种布局|種排版)/gi;
	for (const match of source.matchAll(pattern)) {
		if (Number(match[1]) !== layoutCount) {
			inconsistentLayouts.push(`${relativePath}: ${match[0]}`);
		}
	}
}

const manifest = JSON.parse(
	fs.readFileSync(path.join(root, "public/manifest.json"), "utf8"),
);
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const expectedFacts = [
	[manifest.description.includes(`${maxVideos} videos`), "manifest max videos"],
	[manifest.description.includes(`${layoutCount} layouts`), "manifest layouts"],
	[readme.includes(appleRating), "README rating"],
	[readme.includes(playRating), "README Google Play rating"],
	[readme.includes(`iPhone and iPad version: ${version}`), "README iPhone and iPad version"],
	[readme.includes(`Updated: ${updated}`), "README release date"],
	[readme.includes(`${maxVideos} videos with ${layoutCount} layouts`), "README product limits"],
];
const missingFacts = expectedFacts.filter(([matches]) => !matches).map(([, label]) => label);

if (inconsistentLayouts.length || missingFacts.length) {
	const details = [
		...inconsistentLayouts.map((item) => `Inconsistent layout count: ${item}`),
		...missingFacts.map((item) => `Missing current fact: ${item}`),
	];
	throw new Error(details.join("\n"));
}

console.log(
	`Content facts verified: ${maxVideos} videos, ${layoutCount} layouts, ${appleRating}, ${playRating}.`,
);
