import styles from "./Spinner.module.css";

export default function Spinner({ label = "Loading..." }) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <div className={styles.label}>{label}</div>
    </div>
  );
}

