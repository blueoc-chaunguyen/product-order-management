import styles from "./Input.module.css";

export default function Input({ label, error, id, ...props }) {
  const inputId = id || props.name;
  return (
    <label className={styles.field} htmlFor={inputId}>
      {label ? <div className={styles.label}>{label}</div> : null}
      <input
        id={inputId}
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        {...props}
      />
      {error ? <div className={styles.error}>{error}</div> : null}
    </label>
  );
}

