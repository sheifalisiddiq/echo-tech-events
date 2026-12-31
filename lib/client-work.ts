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
  /** Booth page hero: indexes in `videos` of the lead clip and the card behind it (default [0, 1]). */
  heroClips?: [number, number];
  /** Lead the hero with the first photo instead of a clip; the value is its CSS object-position. */
  heroPhotoFocus?: string;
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
  heroClips: [1, 0],
  videos: reels("360-video-booth", 8, "360 Video Booth"),
  images: [],
};

export const customBranding: ClientWorkSet = {
  title: "Customized Branding Photobooth",
  category: "Photo",
  description: "A photobooth wrapped end to end in the client's brand, from the shell to the on-screen flow. Real footage from delivered brand activations.",
  imagesLabel: "On the floor",
  heroClips: [2, 1],
  videos: reels("custom-branding", 4, "Customized Branding Photobooth"),
  images: [
    { src: "/custom-branding/custom-branding-shot-1.webp", width: 1280, height: 1706, title: "Branded photobooth for a 80th anniversary retail activation" },
    { src: "/custom-branding/custom-branding-shot-2.webp", width: 1280, height: 1706, title: "Branded photobooth in a retail store" },
    { src: "/custom-branding/custom-branding-shot-3.webp", width: 1280, height: 1706, title: "Anniversary-branded photobooth on the retail floor" },
  ],
};

export const classicBooth: ClientWorkSet = {
  title: "Classic Photobooth",
  category: "Photo",
  description: "The ECHO ring-light booth with instant prints and props, set up for weddings, parties and mall activations. Real footage from delivered events.",
  imagesLabel: "On the floor",
  heroClips: [2, 6],
  videos: reels("classic-booth", 8, "Classic Photobooth"),
  images: [
    { src: "/classic-booth/classic-booth-shot-1.webp", width: 1280, height: 1706, title: "Classic photobooth with print station at an outdoor event" },
    { src: "/classic-booth/classic-booth-shot-2.webp", width: 1280, height: 1706, title: "Classic photobooth at a themed party" },
  ],
};

export const scribbleBooth: ClientWorkSet = {
  title: "Scribble Booth",
  category: "Video",
  description: "Hand-drawn animated accents bring guest clips to life. Real footage and guest-facing screens from a delivered event.",
  heroClips: [1, 0],
  videos: [
    { src: "/scribble-video-1.mp4", poster: "/scribble-video-1-poster.jpg", width: 720, height: 1280, title: "Scribble Booth reel 1" },
    { src: "/scribble-video-2.mp4", poster: "/scribble-video-2-poster.jpg", width: 720, height: 1280, title: "Scribble Booth reel 2" },
    { src: "/scribble-video-3.mp4", poster: "/scribble-video-3-poster.jpg", width: 720, height: 1280, title: "Scribble Booth reel 3" },
  ],
  images: [
    { src: "/scribble-shot-1.jpg", width: 1055, height: 1703, title: "Scribble Booth screen 1" },
    { src: "/scribble-shot-2.jpg", width: 1170, height: 2050, title: "Scribble Booth screen 2" },
    { src: "/scribble-shot-3.jpg", width: 1170, height: 2055, title: "Scribble Booth screen 3" },
    { src: "/scribble-shot-4.jpg", width: 1170, height: 1553, title: "Scribble Booth screen 4" },
    { src: "/scribble-shot-5.jpg", width: 1170, height: 1462, title: "Scribble Booth screen 5" },
    { src: "/scribble-shot-6.webp", width: 640, height: 1137, title: "Scribble Booth screen 6" },
  ],
};

export const magicMirror: ClientWorkSet = {
  title: "Magic Selfie Mirror",
  category: "Photo",
  description: "A full-length interactive mirror with guided captures and branded overlays. Real footage from delivered events.",
  chapter: "Selected work",
  imagesLabel: "On the floor",
  heroClips: [6, 1],
  videos: [
    ...Array.from({ length: 10 }, (_, i) => ({
      src: `/magic-mirror/magic-mirror-${i + 1}.mp4`,
      poster: `/magic-mirror/magic-mirror-${i + 1}-poster.jpg`,
      width: i === 8 ? 726 : 720,
      height: 1280,
      title: `Magic Selfie Mirror reel ${i + 1}`,
    })),
  ],
  images: [
    { src: "/magic-mirror/magic-mirror-shot-1.webp", width: 1280, height: 1706, title: "Magic Selfie Mirror at a delivered event" },
  ],
};

export const royalMirror: ClientWorkSet = {
  title: "Royal Magic Selfie Mirror",
  category: "Photo",
  description: "A full-length interactive mirror in an ornate gold frame, made for red-carpet entrances. Real setups from delivered events.",
  imagesLabel: "On the floor",
  heroClips: [0, 2],
  videos: reels("royal-magic-selfie-mirror", 3, "Royal Magic Selfie Mirror"),
  images: [
    { src: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-shot-1.webp", width: 1280, height: 1706, title: "Royal Magic Selfie Mirror with red carpet in a hotel lobby" },
    { src: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-shot-2.webp", width: 1280, height: 1706, title: "Royal Magic Selfie Mirror with rope barriers and print station" },
    { src: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-shot-3.webp", width: 966, height: 1600, title: "Royal Magic Selfie Mirror with a custom monogram screen" },
    { src: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-shot-4.webp", width: 1086, height: 1448, title: "Royal Magic Selfie Mirror with an Eid Al Etihad screen" },
  ],
};

export const dslrCandy: ClientWorkSet = {
  title: "DSLR Candy Photobooth",
  category: "Photo",
  description: "A sleek oval mirror booth with a built-in camera, glowing light ring and instant prints. Real setups from delivered events.",
  imagesLabel: "On the floor",
  heroClips: [0, 1],
  videos: reels("dslr-candy", 4, "DSLR Candy Photobooth"),
  images: [
    { src: "/dslr-candy/dslr-candy-shot-1.webp", width: 1280, height: 1706, title: "DSLR Candy Photobooth with print station in a venue lobby" },
    { src: "/dslr-candy/dslr-candy-shot-2.webp", width: 1280, height: 1706, title: "DSLR Candy Photobooth with softbox lighting and instant prints" },
  ],
};

export const glambot: ClientWorkSet = {
  title: "Glambot",
  category: "Video",
  description: "A high-speed robotic camera arm sweeps in for cinematic slow-motion clips, red-carpet style. Real guest videos and setups from delivered events.",
  imagesLabel: "On the floor",
  heroClips: [2, 3],
  videos: [
    ...reels("glambot", 4, "Glambot"),
    { src: "/glambot/glambot-5.mp4", poster: "/glambot/glambot-5-poster.jpg", width: 720, height: 1280, title: "Glambot robotic camera setup" },
  ],
  images: [{ src: "/glambot/glambot-shot-1.webp", width: 1280, height: 1706, title: "Glambot robotic camera arm set up for an event" }],
};

export const photoMosaicWall: ClientWorkSet = {
  title: "Photo Mosaic Wall",
  category: "Photo",
  description: "Every guest photo becomes a tile in one giant branded mosaic that fills in live through the event. Real walls from delivered events.",
  imagesLabel: "On the floor",
  heroClips: [0, 1],
  videos: [
    { src: "/photo-mosaic-wall/photo-mosaic-wall-1.mp4", poster: "/photo-mosaic-wall/photo-mosaic-wall-1-poster.jpg", width: 720, height: 1280, title: "Photo Mosaic Wall reel 1" },
    { src: "/photo-mosaic-wall/photo-mosaic-wall-2.mp4", poster: "/photo-mosaic-wall/photo-mosaic-wall-2-poster.jpg", width: 480, height: 864, title: "Photo Mosaic Wall reel 2" },
  ],
  images: [
    { src: "/photo-mosaic-wall/photo-mosaic-wall-shot-1.webp", width: 1280, height: 948, title: "Corner mosaic wall with guest capture tablet" },
    { src: "/photo-mosaic-wall/photo-mosaic-wall-shot-2.webp", width: 1280, height: 576, title: "Branded LED photo mosaic wall at a corporate event" },
  ],
};

export const antiGravity: ClientWorkSet = {
  title: "Anti Gravity Photobooth",
  category: "Immersive",
  description: "A tilted room set where guests seem to float, fly and hang from the ceiling. Real sets and guest photos from delivered events.",
  imagesLabel: "Guest photos",
  heroPhotoFocus: "30% 50%",
  videos: reels("anti-gravity", 1, "Anti Gravity Photobooth"),
  images: [
    { src: "/anti-gravity/anti-gravity-shot-1.webp", width: 1080, height: 938, title: "Guest flying through a branded anti-gravity room" },
    { src: "/anti-gravity/anti-gravity-shot-2.webp", width: 1280, height: 854, title: "Guests hanging from the ceiling of a branded hotel room set" },
    { src: "/anti-gravity/anti-gravity-shot-3.webp", width: 1280, height: 854, title: "Group anti-gravity photo in a hotel room set" },
    { src: "/anti-gravity/anti-gravity-shot-4.webp", width: 1280, height: 1180, title: "Guest balancing sideways in a branded office set" },
  ],
};

export const magazineBooth: ClientWorkSet = {
  title: "Magazine Photobooth",
  category: "Photo",
  description: "Guests step into a life-size magazine cover and walk away as the cover star. Real setups from delivered events.",
  imagesLabel: "On the floor",
  heroClips: [2, 0],
  videos: [
    ...reels("magazine-booth", 2, "Magazine Photobooth"),
    { src: "/magazine-booth/magazine-booth-3.mp4", poster: "/magazine-booth/magazine-booth-3-poster.jpg", width: 720, height: 960, title: "Magazine Photobooth reel 3" },
  ],
  images: [
    { src: "/magazine-booth/magazine-booth-shot-1.webp", width: 1280, height: 1706, title: "Life-size magazine cover booth" },
    { src: "/magazine-booth/magazine-booth-shot-2.webp", width: 1170, height: 1318, title: "Magazine cover booth with camera setup" },
  ],
};

/** Sample looks from the AI effects library: style examples, not delivered-event footage. */
const AI_EFFECTS: [file: string, name: string, width: number, height: number][] = [
  ["cinematic-portrait", "Cinematic Portrait", 864, 1184],
  ["aura-portrait", "Aura Portrait", 896, 1200],
  ["watercolor-portrait", "Watercolor Portrait", 864, 1184],
  ["anime-style", "Anime Style", 864, 1184],
  ["oil-painting", "Oil Painting", 864, 1184],
  ["renaissance-portrait", "Renaissance Portrait", 864, 1184],
  ["cyberpunk-portrait", "Cyberpunk Portrait", 896, 1200],
  ["magazine-photoshoot", "Magazine Photoshoot", 864, 1184],
  ["3d-cartoon", "3D Cartoon", 864, 1184],
  ["claymation-style", "Claymation Style", 864, 1184],
  ["comic-book", "Comic Book", 864, 1184],
  ["botanical-portrait", "Botanical Portrait", 864, 1184],
  ["medieval-knight", "Medieval Knight", 864, 1184],
  ["japanese-samurai", "Japanese Samurai", 864, 1184],
  ["egyptian-noble", "Egyptian Noble", 864, 1184],
  ["greek-deity", "Greek Deity", 864, 1184],
  ["neon-future-city", "Neon Future City", 864, 1184],
  ["dubai-nights", "Dubai Nights", 864, 1152],
  ["burj-khalifa", "Burj Khalifa", 896, 1200],
  ["steampunk-inventor", "Steampunk Inventor", 864, 1184],
  ["1920s-ball", "1920s Ball", 864, 1184],
  ["80s-pop-star", "80s Pop Star", 864, 1184],
  ["tarot-card", "Tarot Card", 864, 1184],
  ["viking-warrior", "Viking Warrior", 864, 1184],
];

export const aiPhotoBooth: ClientWorkSet = {
  title: "AI Photobooth",
  category: "AI",
  description: "One photo, endless worlds. Guests pick a style and generative AI turns their portrait into art in seconds. A sample of the effect styles available.",
  imagesLabel: "AI effect styles",
  videos: [],
  images: AI_EFFECTS.map(([file, name, width, height]) => ({ src: `/ai-effects/${file}.webp`, width, height, title: `${name} AI effect` })),
};

/** "3 videos", "24 photos" or "2 videos · 1 photo" for cards and links. */
export const workCounts = (w: ClientWorkSet) =>
  [
    w.videos.length && `${w.videos.length} video${w.videos.length > 1 ? "s" : ""}`,
    w.images.length && `${w.images.length} photo${w.images.length > 1 ? "s" : ""}`,
  ]
    .filter(Boolean)
    .join(" · ");

export type HeroCard = { src: string; title: string; video?: ClientVideo; focus?: string };

/** Booth page hero cards, front one first: two clips, topped up with photos when a booth has fewer. */
export const heroCards = (w: ClientWorkSet): HeroCard[] => {
  const clips = (w.heroClips ?? [0, 1]).flatMap((i): HeroCard[] => {
    const video = w.videos[i];
    return video ? [{ src: video.poster, title: video.title, video }] : [];
  });
  const photos = w.images.map(({ src, title }): HeroCard => ({ src, title }));
  const cards = w.heroPhotoFocus ? [{ ...photos[0], focus: w.heroPhotoFocus }, ...clips] : [...clips, ...photos];
  return cards.slice(0, 2);
};

/** Card image for a set: first video poster, else first photo. */
export const workCover = (w: ClientWorkSet) => w.videos[0]?.poster ?? w.images[0]?.src ?? "/echo-mark.png";

/** Portfolio sections preview 3 tiles: 2 clips + 1 photo, or 3 photos for a photo-only set. The rest is on the booth page. */
export const PREVIEW_VIDEOS = 2;
export const PREVIEW_IMAGES = 1;
export const portfolioPreview = (w: ClientWorkSet): ClientWorkSet => {
  const videos = w.videos.slice(0, PREVIEW_VIDEOS);
  return { ...w, videos, images: w.images.slice(0, videos.length ? PREVIEW_IMAGES : 3) };
};

/**
 * Experiences that have real footage, keyed by experience slug. This is the single source of truth:
 * the booth pages and the Portfolio sections (in this order) read from it. To add a booth,
 * add its clips as a ClientWorkSet above and one line here.
 */
export const workBySlug: Record<string, ClientWorkSet> = {
  "magic-mirror-selfie-booth": magicMirror,
  "royal-magic-selfie-mirror": royalMirror,
  "scribble-booth": scribbleBooth,
  "360-video-booth": video360,
  "customized-branding-photo-booth": customBranding,
  "classic-photo-booth": classicBooth,
  "dslr-candy-photo-booth": dslrCandy,
  "glambot-experience": glambot,
  "magazine-photo-booth": magazineBooth,
  "photo-mosaic-wall": photoMosaicWall,
  "anti-gravity-photo-booth": antiGravity,
  "ai-photo-booth": aiPhotoBooth,
};
