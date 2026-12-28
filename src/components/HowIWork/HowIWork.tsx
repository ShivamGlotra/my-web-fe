import { PrincipalCard } from "@/components/HowIWork/PrincipleCard";
import styles from "./HowIWork.module.scss";
import { getPrinciples } from "@/lib/contentful";
import { Section } from "@/components/Section";

export const HowIWork = async () => {
  const principles = await getPrinciples();
  return (
    <Section
      id="how"
      eyebrow="How I work"
      title="My Problem-Solving Approach"
      intro="Habits I've developed through my experience in software engineering and restaurant management."
      tone="band"
    >
      <ul className={styles.grid}>
        {principles.map((principle) => (
          <PrincipalCard key={principle.id} principle={principle} />
        ))}
      </ul>
    </Section>
  );
};
