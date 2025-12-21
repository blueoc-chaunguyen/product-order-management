import { formatDate } from "../../../utils/format";
import StatusBadge from "../../../ui/StatusBadge/StatusBadge";
import styles from "./OrderTimeline.module.css";

export default function OrderTimeline({ timeline }) {
  if (!timeline || timeline.length === 0) return null;
  return (
    <div className={styles.wrap}>
      {timeline.map((t, idx) => (
        <div key={`${t.date}-${idx}`} className={styles.item}>
          <div className={styles.date}>{formatDate(t.date)}</div>
          <div className={styles.text}>
            Status changed to <StatusBadge status={t.status} />
          </div>
        </div>
      ))}
    </div>
  );
}

