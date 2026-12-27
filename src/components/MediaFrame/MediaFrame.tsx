import type { ImageAsset } from "@/types/content";
import styles from "./MediaFrame.module.scss";
import { SiteImage } from "@/components/SiteImage";

export type AspectRatio = `${number} / ${number}`;

type MediaFrameProps = {
  image?: ImageAsset;
  ratio?: AspectRatio;
  sizes: string;
  preload?: boolean;
  className?: string;
};

export const MediaFrame = ({ image, ratio, sizes, preload, className }: MediaFrameProps) => {
  return (
    <div className={[styles.frame, className].filter(Boolean).join(" ")} style={{ aspectRatio: ratio }}>
      {image ? (
        <SiteImage image={image} sizes={sizes} className={styles.image} preload={preload} />
      ) : (
        <span className={styles.placeholder} aria-hidden="true" />
      )}
    </div>
  );
};
