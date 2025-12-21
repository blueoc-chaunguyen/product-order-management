import styles from "./FormField.module.css";

export default function FormTextarea({ label, error, id, ...props }) {
  const inputId = id || props.name;
  return (
    <label className={styles.field} htmlFor={inputId}>
      <div className={styles.label}>
        {label} {props.required ? <span className={styles.req}>*</span> : null}
      </div>
      <textarea
        id={inputId}
        className={`${styles.control} ${styles.textarea} ${error ? styles.errorBorder : ""}`}
        {...props}
      />
      {error ? <div className={styles.error}>{error}</div> : null}
    </label>
  );
}

