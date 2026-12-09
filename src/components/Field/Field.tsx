import styles from "./Field.module.scss";
import { Icon } from "@/components/Icon";

type FieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  required?: boolean;
  maxLength?: number;
  multiline?: boolean;
  rows?: number;
  type?: "text" | "email";
  autoComplete?: string;
};

export const Field = ({
  id,
  name,
  label,
  value,
  onChange,
  hint,
  error,
  required,
  maxLength,
  multiline = false,
  rows = 6,
  type = "text",
  autoComplete,
}: FieldProps) => {
  const hintID = hint ? `${id}-hint` : undefined;
  const errorID = error ? `${id}-error` : undefined;
  const describedBy = [hintID, errorID].filter(Boolean).join(" ") || undefined;

  const shared = {
    id,
    name,
    value,
    required,
    maxLength,
    className: styles.control,
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {hint && (
        <p id={hintID} className={styles.hint}>
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && (
        <p id={errorID} className={styles.error}>
          <Icon name="warning" />
          {error}
        </p>
      )}
    </div>
  );
};
