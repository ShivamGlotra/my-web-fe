import { ReactNode, Ref } from "react";
import styles from "./Alert.module.scss";
import { Icon } from "@/components/Icon";

type AlertProps = {
  tone: "success" | "error" | "info";
  title: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>; // Lets the parent component access the DOM node of the Alert component
};

export const Alert = ({ tone, title, children, ref }: AlertProps) => {
  return (
    <div ref={ref} tabIndex={-1} className={[styles.alert, styles[tone]].join(" ")}>
      <Icon name={tone === "error" ? "warning" : "check"} className={styles.icon} />
      <p className={styles.title}>{title}</p>
      {children && <div className={styles.text}>{children}</div>}
    </div>
  );
};
