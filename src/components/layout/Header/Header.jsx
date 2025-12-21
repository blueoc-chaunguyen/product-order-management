import { useNavigate } from "react-router-dom";
import useAuth from "../../../state/useAuth";
import Button from "../../../ui/Button/Button";
import styles from "./Header.module.css";

export default function Header({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    const ok = window.confirm("Are you sure you want to logout?");
    if (!ok) return;
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.hamburger} type="button" onClick={onToggleSidebar} aria-label="Menu">
          ☰
        </button>
        <div className={styles.brand}>OMS</div>
      </div>
      <div className={styles.right}>
        <div className={styles.user}>
          <div className={styles.avatar} aria-hidden="true">
            {user?.name?.slice(0, 1)?.toUpperCase() || "U"}
          </div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>{user?.name || "User"}</div>
            <div className={styles.userEmail}>{user?.email}</div>
          </div>
        </div>
        <Button variant="secondary" onClick={onLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
}

