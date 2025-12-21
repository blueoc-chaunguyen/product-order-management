import styles from "./FormField.module.css";

export default function FormInput({ label, error, id, ...props }) {
  const inputId = id || props.name;
  return (
    <label className={styles.field} htmlFor={inputId}>
      <div className={styles.label}>
        {label} {props.required ? <span className={styles.req}>*</span> : null}
      </div>
      <input
        id={inputId}
        className={`${styles.control} ${error ? styles.errorBorder : ""}`}
        {...props}
      />
      {error ? <div className={styles.error}>{error}</div> : null}
    </label>
  );
}

