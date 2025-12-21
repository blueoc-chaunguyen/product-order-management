import { Link } from "react-router-dom";
import Button from "../../ui/Button/Button";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.code}>404</div>
        <div className={styles.title}>Page not found</div>
        <div className={styles.sub}>The page you're looking for doesn't exist.</div>
        <Link to="/dashboard">
          <Button>Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}

