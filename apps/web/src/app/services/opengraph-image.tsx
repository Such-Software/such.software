import { gameOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Such Software: three things, done well";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return gameOgImage({
    title: "Three things, done well",
    tagline: "Commerce and hosting, custom apps, and crypto and payments integration.",
    accent: "#34d399",
    badge: "Services",
  });
}
