import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Text } from "@/components/Text";
import styles from "./MessagePage.module.scss";

type MessagePageProps = {
  label: string;
  title: string;
  text: string;
  children: React.ReactNode;
};

export const MessagePage = ({ label, title, text, children }: MessagePageProps) => {
  return (
    <Container className={styles.page}>
      <hgroup className={styles.titleGroup}>
        <Text size="label" accent>
          {label}
        </Text>
        <Heading level={1}>{title}</Heading>
      </hgroup>
      <Text size="lead" muted className={styles.text}>
        {text}
      </Text>
      <div className={styles.actions}>{children}</div>
    </Container>
  );
};
