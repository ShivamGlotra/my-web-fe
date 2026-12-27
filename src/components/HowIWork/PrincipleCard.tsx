import { Card } from "@/components/Card";
import styles from "./PrincipalCard.module.scss";
import type { Principle } from "@/types/content";
import { Heading } from "@/components/Heading";
import { Text } from "@/components/Text";
import { SiteImage } from "@/components/SiteImage";

type PrincipalCardProps = {
  principle: Principle;
};

export const PrincipalCard = ({ principle }: PrincipalCardProps) => {
  const { title, description, illustration } = principle;

  return (
    <Card type="li" className={styles.card}>
      <div className={styles.art}>
        {illustration ? (
          <SiteImage
            image={illustration}
            sizes="(min-width: 64rem) 230px, (min-width: 30rem) 50vw, 100vw"
            className={styles.image}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true" />
        )}
      </div>
      <Heading level={3} size="sm">
        {title}
      </Heading>
      <Text muted size="small">
        {description}
      </Text>
    </Card>
  );
};
