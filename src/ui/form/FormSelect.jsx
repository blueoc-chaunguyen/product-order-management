import styles from "./FormField.module.css";

export default function FormSelect({ label, error, id, options, ...props }) {
  const inputId = id || props.name;
  return (
    <label className={styles.field} htmlFor={inputId}>
      <div className={styles.label}>{label}</div>
      <select
        id={inputId}
        className={`${styles.control} ${error ? styles.errorBorder : ""}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? <div className={styles.error}>{error}</div> : null}
    </label>
  );
}

