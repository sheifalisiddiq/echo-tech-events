export type ClientVideo = { src: string; poster: string; width: number; height: number; title: string };
export type ClientImage = { src: string; width: number; height: number; title: string };

export type ClientWorkSet = {
  title: string;
  category: string;
  description: string;
  videos: ClientVideo[];
  images: ClientImage[];
  /** Label above the still images (default "Guest-facing screens"). */
  imagesLabel?: string;
  /** Right-edge chapter rail label (default "Selected work"). */
  chapter?: string;
};

/** `count` vertical 720x1280 clips at /<folder>/<folder>-<n>.mp4 with matching -poster.jpg. */
const reels = (folder: string, count: number, label: string): ClientVideo[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `/${folder}/${folder}-${i + 1}.mp4`,
    poster: `/${folder}/${folder}-${i + 1}-poster.jpg`,
    width: 720,
    height: 1280,
    title: `${label} reel ${i + 1}`,
  }));

export const video360: ClientWorkSet = {
  title: "360 Degree Video Booth",
  category: "Video",
  description: "Guests step onto the platform while the camera orbits them for a slow-motion, branded clip. Real setups and guest videos from delivered events.",
  imagesLabel: "On the floor",
  videos: reels("360-video-booth", 8, "360 Video Booth"),
  images: [],
};

export const customBranding: ClientWorkSet = {
  title: "Customized Branding Photobooth",
  category: "Photo",
  description: "A photobooth wrapped end to end in the client's brand, from the shell to the on-screen flow. Real footage from delivered brand activations.",
  imagesLabel: "On the floor",
  videos: reels("custom-branding", 4, "Customized Branding Photobooth"),
  images: [
    { src: "/custom-branding/custom-branding-shot-1.webp", width: 1280, height: 1706, title: "Branded photobooth for a 80th anniversary retail activation" },
    { src: "/custom-branding/custom-branding-shot-2.webp", width: 1280, height: 1706, title: "Branded photobooth in a retail store" },
  ],
};

export const classicBooth: ClientWorkSet = {
  title: "Classic Photobooth",
  category: "Photo",
  description: "The ECHO ring-light booth with instant prints and props, set up for weddings, parties and mall activations. Real footage from delivered events.",
  imagesLabel: "On the floor",
  videos: reels("classic-booth", 8, "Classic Photobooth"),
  images: [
    { src: "/classic-booth/classic-booth-shot-1.webp", width: 1280, height: 1706, title: "Classic photobooth with print station at an outdoor event" },
    { src: "/classic-booth/classic-booth-shot-2.webp", width: 1280, height: 1706, title: "Classic photobooth at a themed party" },
  ],
};

export const magicMirror: ClientWorkSet = {
  title: "Royal Magic Mirror",
  category: "Photo",
  description: "A full-length interactive mirror with guided captures and branded overlays. Real footage from delivered events.",
  chapter: "Selected work",
  imagesLabel: "On the floor",
  videos: Array.from({ length: 10 }, (_, i) => ({
    src: `/magic-mirror/magic-mirror-${i + 1}.mp4`,
    poster: `/magic-mirror/magic-mirror-${i + 1}-poster.jpg`,
    width: i === 8 ? 726 : 720,
    height: 1280,
    title: `Magic Mirror reel ${i + 1}`,
  })),
  images: [{ src: "/magic-mirror/magic-mirror-shot-1.webp", width: 1280, height: 1706, title: "Magic Mirror at a delivered event" }],
};

/** Portfolio sections show the first 2 videos + first photo; the rest appears in "More footage" below them. */
export const PREVIEW_VIDEOS = 2;
export const PREVIEW_IMAGES = 1;
export const portfolioPreview = (w: ClientWorkSet): ClientWorkSet => ({
  ...w,
  videos: w.videos.slice(0, PREVIEW_VIDEOS),
  images: w.images.slice(0, PREVIEW_IMAGES),
});

/**
 * Experiences that have real footage, keyed by experience slug. This is the single source of truth:
 * the home rail, the booth pages and the Portfolio category row all read from it. To add a booth,
 * add its clips as a ClientWorkSet above and one line here.
 */
export const workBySlug: Record<string, ClientWorkSet> = {
  "magic-mirror-selfie-booth": magicMirror,
  "360-video-booth": video360,
  "customized-branding-photo-booth": customBranding,
  "classic-photo-booth": classicBooth,
};

/** All booth footage sets, in display order. */
export const allWork: ClientWorkSet[] = Object.values(workBySlug);
