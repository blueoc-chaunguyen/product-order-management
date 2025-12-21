import styles from "./Button.module.css";

export default function Button({
  variant = "primary",
  type = "button",
  disabled,
  isLoading,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`${styles.btn} ${styles[variant]}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
}

