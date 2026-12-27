import { ImageAsset } from "@/types/content";
import Image from "next/image";

type SiteImageProps = {
  image?: ImageAsset;
  sizes: string;
  preload?: boolean;
  className?: string;
};

export const SiteImage = ({ image, sizes, preload = false, className }: SiteImageProps) => {
  if (!image) return null;
  return (
    <Image
      src={image.url}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={preload}
      className={className}
    />
  );
};
