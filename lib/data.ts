import { workBySlug } from "@/lib/client-work";

export type Experience = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Photo" | "Video" | "AI" | "Immersive" | "Games";
  description: string;
  /** Card still: real event poster when footage exists, otherwise an ECHO AI-generated render. */
  image: string;
  /** Real delivered-event footage; when set, cards play it instead of the still image. */
  video?: string;
  poster?: string;
  featured?: boolean;
};

export const experiences: Experience[] = [
  { slug: "magic-mirror-selfie-booth", title: "Magic Selfie Mirror", shortTitle: "Magic Selfie Mirror", category: "Photo", description: "A full-length interactive mirror with guided captures and branded overlays.", image: "/magic-mirror/magic-mirror-1-poster.jpg", video: "/magic-mirror/magic-mirror-1.mp4", poster: "/magic-mirror/magic-mirror-1-poster.jpg", featured: true },
  { slug: "royal-magic-selfie-mirror", title: "Royal Magic Selfie Mirror", shortTitle: "Royal Selfie Mirror", category: "Photo", description: "A full-length interactive mirror in an ornate gold frame, made for red-carpet entrances.", image: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-1-poster.jpg", video: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-1.mp4", poster: "/royal-magic-selfie-mirror/royal-magic-selfie-mirror-1-poster.jpg" },
  { slug: "dslr-candy-photo-booth", title: "DSLR Candy Photobooth", shortTitle: "DSLR Candy", category: "Photo", description: "Studio-quality portraits from a compact, beautifully styled booth.", image: "/dslr-candy/dslr-candy-1-poster.jpg", video: "/dslr-candy/dslr-candy-1.mp4", poster: "/dslr-candy/dslr-candy-1-poster.jpg" },
  { slug: "customized-branding-photo-booth", title: "Customized Branding Photobooth", shortTitle: "Custom Branding", category: "Photo", description: "A photobooth wrapped end to end in your brand, from the shell to the on-screen flow.", image: "/custom-branding/custom-branding-1-poster.jpg", video: "/custom-branding/custom-branding-1.mp4", poster: "/custom-branding/custom-branding-1-poster.jpg", featured: true },
  { slug: "classic-photo-booth", title: "Classic Photobooth", shortTitle: "Classic Booth", category: "Photo", description: "The ring-light booth with instant prints and props, refined for modern events.", image: "/classic-booth/classic-booth-1-poster.jpg", video: "/classic-booth/classic-booth-1.mp4", poster: "/classic-booth/classic-booth-1-poster.jpg", featured: true },
  { slug: "magazine-photo-booth", title: "Magazine Photobooth", shortTitle: "Magazine", category: "Photo", description: "Guests step into a life-size magazine cover and walk away as the cover star.", image: "/magazine-booth/magazine-booth-1-poster.jpg", video: "/magazine-booth/magazine-booth-1.mp4", poster: "/magazine-booth/magazine-booth-1-poster.jpg" },
  { slug: "overhead-photo-booth", title: "Overhead Photobooth", shortTitle: "Overhead", category: "Photo", description: "A top-down camera turns the floor into the frame for playful, creative group shots.", image: "/hero-booth-contact.png" },
  { slug: "360-video-booth", title: "360 Degree Video Booth", shortTitle: "360 Video", category: "Video", description: "Dynamic orbiting video clips with event-ready effects and branding.", image: "/360-video-booth/360-video-booth-1-poster.jpg", video: "/360-video-booth/360-video-booth-1.mp4", poster: "/360-video-booth/360-video-booth-1-poster.jpg", featured: true },
  { slug: "ai-photo-booth", title: "AI Photobooth", shortTitle: "AI Photo Booth", category: "AI", description: "Turn portraits into imaginative branded worlds using generative AI.", image: "/ai-effects/cinematic-portrait.webp", featured: true },
  { slug: "ai-video-booth", title: "AI Video Booth", shortTitle: "AI Video Booth", category: "AI", description: "Short guest clips transformed into stylized, branded AI videos ready to share.", image: "/hero-home-360.png" },
  { slug: "anti-gravity-photo-booth", title: "Anti Gravity Photobooth", shortTitle: "Anti Gravity", category: "Immersive", description: "A perspective-bending set that creates impossible-looking portraits.", image: "/anti-gravity/anti-gravity-1-poster.jpg", video: "/anti-gravity/anti-gravity-1.mp4", poster: "/anti-gravity/anti-gravity-1-poster.jpg" },
  { slug: "glambot-experience", title: "Glambot", shortTitle: "Glambot", category: "Video", description: "Cinematic, high-speed robotic camera moves for red-carpet-level slow motion.", image: "/glambot/glambot-1-poster.jpg", video: "/glambot/glambot-1.mp4", poster: "/glambot/glambot-1-poster.jpg", featured: true },
  { slug: "kaleidoscope-photo-booth", title: "Kaleidoscope Photobooth", shortTitle: "Kaleidoscope", category: "Immersive", description: "Mirrored, multiplied reflections that turn every guest into a living pattern.", image: "/hero-home-magic-mirror.png" },
  { slug: "photo-mosaic-wall", title: "Photo Mosaic Wall", shortTitle: "Mosaic Wall", category: "Photo", description: "Guest photos printed as tiles that build a large branded mosaic through the event.", image: "/photo-mosaic-wall/photo-mosaic-wall-1-poster.jpg", video: "/photo-mosaic-wall/photo-mosaic-wall-1.mp4", poster: "/photo-mosaic-wall/photo-mosaic-wall-1-poster.jpg" },
  { slug: "scribble-booth", title: "Scribble Booth", shortTitle: "Scribble Booth", category: "Video", description: "Hand-drawn animated accents bring guest clips to life.", image: "/scribble-video-1-poster.jpg", video: "/scribble-video-1.mp4", poster: "/scribble-video-1-poster.jpg" },
  { slug: "spin-the-wheel", title: "Spin The Wheel", shortTitle: "Spin The Wheel", category: "Games", description: "A branded prize wheel that draws crowds and rewards every spin.", image: "/hero-home-activation.png" },
  { slug: "tic-tac-toe-game", title: "Tic Tac Toe Game", shortTitle: "Tic Tac Toe", category: "Games", description: "A giant, branded take on the classic game for quick head-to-head play.", image: "/why-echo-brand.png" },
  { slug: "timer-challenge", title: "Timer Challenge", shortTitle: "Timer Challenge", category: "Games", description: "Stop the clock at the perfect moment to win, a simple game with real suspense.", image: "/hero-home-oak-booth.png" },
  { slug: "quiz-game", title: "Quiz Game", shortTitle: "Quiz Game", category: "Games", description: "An interactive touchscreen quiz tailored to your brand, product or audience.", image: "/why-echo-support.png" },
];

/** Experiences with real footage: shown on the home rail and given a video page. */
export const featured = experiences.filter((item) => item.slug in workBySlug);

export const occasions = [
  ["Corporate Events", "Polished guest experiences designed to complement professional gatherings.", "/magic-mirror/magic-mirror-shot-1.webp"],
  ["Brand Activations", "Interactive moments that put the brand naturally inside the experience.", "/custom-branding/custom-branding-shot-1.webp"],
  ["Exhibitions & Conferences", "High-throughput, engaging installations for busy event environments.", "/custom-branding/custom-branding-shot-2.webp"],
  ["Luxury Hotels", "Elegant technology that sits comfortably in elevated hospitality settings.", "/magic-mirror/magic-mirror-5-poster.jpg"],
  ["Mall Activations", "Visually magnetic experiences created to invite and engage passing audiences.", "/360-video-booth/360-video-booth-4-poster.jpg"],
  ["Weddings & Private Celebrations", "Personalized keepsakes and joyful moments for meaningful occasions.", "/classic-booth/classic-booth-shot-2.webp"],
] as const;

export const faq = [
  ["Where does ECHO BOOTHS operate?", "ECHO is based in Dubai and creates event experiences across Dubai and the UAE. Availability for a specific date and location is confirmed during quotation."],
  ["Can the experience be customized for our brand?", "Yes. Depending on the selected experience, customization can include visual overlays, print layouts, digital backgrounds, physical styling and guest-facing screens."],
  ["How far in advance should we enquire?", "Early enquiries are recommended, especially for peak event dates. Share your date and preferred experience and the team can confirm availability."],
  ["Does ECHO handle setup and on-site operation?", "ECHO plans the equipment setup and event execution requirements with you. The exact staffing and support scope is outlined in the quotation."],
  ["What information is needed for a quotation?", "Event date, location, event type, estimated operating hours, preferred experience and any branding or customization requirements are the best starting point."],
] as const;

export type Review = {
  name: string;
  when: string;
  stars: number;
  text: string;
  ownerReply: string;
  url: string;
};

export type Testimonial = { text: string };

/** Verbatim client testimonials (unnamed, from different clients). Not Google reviews. */
export const testimonials: Testimonial[] = [
  { text: "Hello thank you so much for your amazing service. This is definitely not the last time that we will be working together. On time and very professional. Thanks again," },
  { text: "Thank you of being a part of our event. All the guests were happy of the quality of the service you provided and pictures were so professional and all my guest have given us a beautiful and wonderful feedback. I'll make sure to book you again in my next happy event." },
  { text: "The lady which was giving the service was professional and giving the service with a smile I would like to thank her for being so delightful with the guests" },
];

/** Verbatim Google reviews of ECHO TECH EVENTS. Append new reviews here. */
export const reviews: Review[] = [
  {
    name: "Domenica Passariello",
    when: "3 months ago",
    stars: 5,
    text: "huge thank you to Imelda Jocson and Abdulrehman for the amazing service! Abdulrehman set up the photo booth quickly and was incredibly patient and accommodating, even though we asked to move it multiple times throughout the event. Imelda was friendly, professional, and made sure all of our guests had a wonderful experience. Everything ran seamlessly—highly recommend! 5 stars!",
    ownerReply: "Thank you so much for your wonderful 5-star review and recommendation! We truly appreciate your kind words.\nWe’re delighted to hear that you and your guests had a great experience. Your appreciation for Abdulrehman and Imelda means a lot, and we’ll be sure to share your feedback with them. They will be thrilled to know their efforts made a positive impact.\nIt was a pleasure being part of your event, and we look forward to supporting you again in the future. Thank you once again for choosing ECHO TECH EVENTS!🙏🤝",
    url: "https://share.google/sVRqwtLsubdHQdYHs",
  },
  {
    name: "Dr. Ayesha Salem Al Dhaheri",
    when: "6 months ago",
    stars: 5,
    text: "It was a wonderful experience having the Magic Mirror at our family gathering. We truly enjoyed it, and it added a special touch to the event. We were especially fortunate to have a staff member who clearly loves her job—her positive attitude and warm smile made the experience even more enjoyable for everyone 😍",
    ownerReply: "Thank you so much, Dr. Ayesha! 😊 It means a lot to us. We’re so happy to hear that you and your family enjoyed the Magic Mirror experience. It was a pleasure being part of your special gathering. Hope to see you again at your next event!",
    url: "https://share.google/wzV28Hph3YV65Q8Az",
  },
];
