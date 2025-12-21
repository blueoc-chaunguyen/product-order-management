import styles from "./StatusBadge.module.css";

const MAP = {
  Active: "success",
  Inactive: "muted",
  Pending: "warning",
  Processing: "info",
  Completed: "success",
  Cancelled: "danger"
};

export default function StatusBadge({ status }) {
  const variant = MAP[status] || "muted";
  return <span className={`${styles.badge} ${styles[variant]}`}>{status}</span>;
}

