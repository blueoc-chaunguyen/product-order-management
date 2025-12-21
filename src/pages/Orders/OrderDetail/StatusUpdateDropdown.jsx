import Button from "../../../ui/Button/Button";
import styles from "./StatusUpdateDropdown.module.css";

const NEXT = {
  Pending: ["Processing", "Cancelled"],
  Processing: ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: []
};

export default function StatusUpdateDropdown({ currentStatus, onUpdate, isUpdating }) {
  const options = NEXT[currentStatus] || [];

  if (options.length === 0) {
    return <div className={styles.locked}>No status changes available.</div>;
  }

  return (
    <div className={styles.wrap}>
      {options.map((s) => (
        <Button key={s} variant={s === "Cancelled" ? "danger" : "secondary"} onClick={() => onUpdate(s)} isLoading={isUpdating}>
          Mark as {s}
        </Button>
      ))}
    </div>
  );
}

