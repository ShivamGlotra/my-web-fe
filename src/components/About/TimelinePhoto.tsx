import { ImageAsset } from "@/types/content";
import styles from "./TimelinePhoto.module.scss";
import { SiteImage } from "@/components/SiteImage";

type TimelinePhotoProps = {
  photo?: ImageAsset;
};

export const TimelinePhoto = ({ photo }: TimelinePhotoProps) => {
  if (!photo) return null;
  const hasPhoto = Boolean(photo?.url && photo?.width && photo?.height && photo?.alt);
  return (
    <figure className={styles.photo}>
      {hasPhoto ? (
        <SiteImage image={photo} sizes="(min-width: 48rem) 300px, 100vw" className={styles.image} />
      ) : (
        <span className={styles.placeholder} aria-hidden="true">
          Photo
        </span>
      )}
    </figure>
  );
};
