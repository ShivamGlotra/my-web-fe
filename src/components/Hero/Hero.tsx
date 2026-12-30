import { HeroPhoto } from "@/components/Hero/HeroPhoto";
import { Affiliations } from "@/components/Hero/Affiliations";
import { getHero, getSiteSettings } from "@/lib/contentful";
import styles from "./Hero.module.scss";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { Heading } from "@/components/Heading";
import { Text } from "@/components/Text";
import { Link } from "@/components/Link";

export const Hero = async () => {
  const [hero, site] = await Promise.all([getHero(), getSiteSettings()]);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.grid}>
          <div className={styles.content}>
            <hgroup className={styles.titleGroup}>
              <Text size="label" accent>
                {hero.eyebrow}
              </Text>
              <Heading level={1} id="hero-heading">
                {hero.headline}
              </Heading>
            </hgroup>

            <Text size="lead" className={styles.intro}>
              {hero.intro}
              <br />
              <strong>{hero.question}</strong>
            </Text>

            <div className={styles.actions}>
              <Button href="#work">View projects</Button>
              <Button href="#contact" variant="secondary">
                Get in touch
              </Button>
              <Link href={site.cvUrl} external>
                Resume (PDF)
              </Link>
            </div>

            {site.availability.open && (
              <div className={styles.availability}>
                <Text className={styles.status}>{site.availability.label}</Text>
                {site.availabilityDetail && <Text className={styles.detail}>{site.availabilityDetail}</Text>}
              </div>
            )}
          </div>

          <div className={styles.media}>
            <HeroPhoto photo={hero.photo} name={site.firstName + " " + site.lastName} location={site.location} />
          </div>
        </div>

        <Affiliations items={site.affiliations} />
      </Container>
    </section>
  );
};
