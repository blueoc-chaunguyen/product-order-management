import Card from "../../ui/Card/Card";
import styles from "./StatsCard.module.css";

export default function StatsCard({ title, value, icon, variant }) {
  return (
    <Card>
      <div className={styles.row}>
        <div className={`${styles.icon} ${variant ? styles[variant] : ""}`}>{icon}</div>
        <div className={styles.meta}>
          <div className={styles.title}>{title}</div>
          <div className={styles.value}>{value}</div>
        </div>
      </div>
    </Card>
  );
}

