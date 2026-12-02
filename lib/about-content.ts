/** Official ECHO BOOTHS About copy, structured as the chapters of a scroll journey. */

export type ChapterKind = "story" | "services" | "purpose" | "philosophy" | "values" | "vision" | "future";

export type AboutChapter = {
  id: string;
  kind: ChapterKind;
  number: string;
  label: string;
  /** Title split around the highlighted part: [before, highlighted]. */
  title: readonly [string, string];
  /** First paragraph: lit word-by-word as the scene plays. */
  lead: string;
  body: readonly string[];
  video: string;
  poster: string;
};

export const aboutChapters: readonly AboutChapter[] = [
  {
    id: "story",
    kind: "story",
    number: "01",
    label: "Our Story",
    title: ["Every great brand begins with", "a vision."],
    lead: "Every great brand begins with a vision. Ours began with a passion for events, creativity, technology, and the belief that ordinary moments can become extraordinary experiences.",
    body: [
      "With seven years of personal experience in the event industry, our founder, Vijay Ingle, developed a deep understanding of what makes an event memorable—not just its setup, but the experiences, emotions, and moments people take home with them.",
      "Driven by the ambition to build something of his own, Vijay joined hands with Abdulrehman, and in March 2025, they founded ECHO Tech Events. What began as a vision to bring innovative event experiences to the UAE became the foundation of a bigger ambition.",
      "ECHO Booths was born from that vision—a dedicated brand focused on premium photo booths, interactive entertainment, event technology, and creating experiences that bring people together.",
      "Today, we continue to build our journey with creativity, determination, and a vision to become a leading name in the event industry.",
    ],
    video: "/classic-booth/classic-booth-1.mp4",
    poster: "/classic-booth/classic-booth-1-poster.jpg",
  },
  {
    id: "what-we-do",
    kind: "services",
    number: "02",
    label: "What We Do",
    title: ["Experiences people", "remember."],
    lead: "We specialise in creating engaging, interactive, and premium experiences for events of every kind.",
    body: [
      "From corporate events, exhibitions, brand activations, product launches, and festivals to weddings and private celebrations, we bring together technology, entertainment, and creativity to make every occasion more memorable.",
      "Our experiences go beyond capturing photographs. We create opportunities for people to interact, express themselves, have fun, and connect with brands in meaningful ways.",
      "Through innovative photo booths, immersive video experiences, AI-powered activations, and customised interactive solutions, we help transform events into experiences people remember.",
    ],
    video: "/360-video-booth/360-video-booth-2.mp4",
    poster: "/360-video-booth/360-video-booth-2-poster.jpg",
  },
  {
    id: "purpose",
    kind: "purpose",
    number: "03",
    label: "Our Purpose",
    title: ["Our", "purpose."],
    lead: "We believe event entertainment should be more than just equipment placed at a venue. It should create excitement. It should encourage interaction. It should bring people together. And most importantly, it should leave guests with something worth remembering.",
    body: [
      "Our purpose is to transform ordinary event moments into extraordinary experiences through the perfect combination of innovation, creativity, technology, and professional execution.",
      "Every event is different, every client has a unique vision, and we believe every experience should reflect that.",
    ],
    video: "/magic-mirror/magic-mirror-3.mp4",
    poster: "/magic-mirror/magic-mirror-3-poster.jpg",
  },
  {
    id: "philosophy",
    kind: "philosophy",
    number: "04",
    label: "Our Philosophy",
    title: ["Quality", "above everything."],
    lead: "Growth means nothing without quality.",
    body: [
      "At ECHO Booths, our ambition is not simply to become the biggest company, but to become one of the most trusted and respected names in the event technology industry.",
      "We are committed to maintaining premium standards in everything we deliver—from the quality, design, and performance of our booths to our service, presentation, team professionalism, and execution.",
      "We believe our clients deserve more than just a booth. They deserve premium experiences, dependable service, attention to detail, and the confidence that their event is in the right hands.",
      "As we grow, one thing will never change: our commitment to quality, our clients, and the experience we deliver.",
    ],
    video: "/custom-branding/custom-branding-1.mp4",
    poster: "/custom-branding/custom-branding-1-poster.jpg",
  },
  {
    id: "values",
    kind: "values",
    number: "05",
    label: "What We Stand For",
    title: ["Our", "values."],
    lead: "The standards behind every booth, every activation and every client relationship.",
    body: [],
    video: "/scribble-video-1.mp4",
    poster: "/scribble-video-1-poster.jpg",
  },
  {
    id: "vision",
    kind: "vision",
    number: "06",
    label: "Our Vision",
    title: ["To become No. 1", "in the UAE."],
    lead: "Our vision is to establish ECHO Booths as the UAE’s leading premium photo booth and event technology company—a brand recognised for quality, innovation, creativity, reliability, and exceptional client experiences.",
    body: [
      "We aspire to become the first choice for event agencies, corporates, leading brands, venues, and individuals looking for premium event experiences.",
      "We are not building a business just to be another name in the industry. We are building a brand that aspires to lead it, raise standards, and set new benchmarks for what event technology experiences can be.",
    ],
    video: "/360-video-booth/360-video-booth-5.mp4",
    poster: "/360-video-booth/360-video-booth-5-poster.jpg",
  },
  {
    id: "future",
    kind: "future",
    number: "07",
    label: "Our Future",
    title: ["Beyond", "the UAE."],
    lead: "Our ambitions extend beyond the UAE.",
    body: [
      "We aim to grow into a stronger organisation with an exceptional team, an expanding range of innovative experiences, advanced technology, and long-term partnerships across the event industry.",
      "Our roadmap is to strengthen our presence throughout the UAE, establish ECHO Booths as a market-leading brand, and eventually expand into international markets with branches across the world.",
      "We understand that building something meaningful takes time, consistency, hard work, and the right standards. We are committed to that journey—one event, one experience, and one relationship at a time.",
    ],
    video: "/360-video-booth/360-video-booth-1.mp4",
    poster: "/360-video-booth/360-video-booth-1-poster.jpg",
  },
];

export const aboutValues: readonly (readonly [string, string])[] = [
  ["Premium Quality", "We believe excellence is in the details. We strive to deliver premium booths, reliable technology, exceptional presentation, and experiences that meet the highest standards."],
  ["Innovation", "We continuously explore new technologies, ideas, and creative possibilities to bring fresh and exciting experiences to the event industry."],
  ["Exceptional Service", "From the first enquiry to the final execution, we aim to provide a seamless, professional, and dependable experience for every client."],
  ["Creativity", "We believe every event is an opportunity to create something unique. We embrace new concepts, customisation, and creative solutions that make each activation stand out."],
  ["Client Satisfaction", "Our success is not measured only by the events we execute, but by the trust we earn and the satisfaction of the clients we serve."],
  ["Integrity & Reliability", "We value honest communication, professionalism, accountability, and delivering on our commitments."],
];

export const eventTypes = ["Corporate events", "Exhibitions", "Brand activations", "Product launches", "Festivals", "Weddings", "Private celebrations"];

export const purposeLines = ["It should create excitement.", "It should encourage interaction.", "It should bring people together."];

export const philosophyQuote = ["We don’t aim to grow at the cost of quality.", "We aim to grow because of quality."] as const;

export const futureClose = "Our journey has only just begun.";
