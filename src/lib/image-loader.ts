type ImageLoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

const imageLoader = ({ src, width, quality = 75 }: ImageLoaderProps): string => {
  // If the image is not from Contentful, return the original URL
  if (!src.startsWith("https://images.ctfassets.net/")) return src;

  const url = new URL(src);

  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality));
  url.searchParams.set("fm", "webp"); // Convert to WebP format for better compression

  return url.toString();
};

export default imageLoader;
