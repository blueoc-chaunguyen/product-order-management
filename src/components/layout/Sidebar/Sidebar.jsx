import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

function Icon({ children }) {
  return <span className={styles.icon}>{children}</span>;
}

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles.nav}>
          <NavLink to="/dashboard" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`} onClick={onClose}>
            <Icon>▦</Icon> Dashboard
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`} onClick={onClose}>
            <Icon>◼︎</Icon> Products
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`} onClick={onClose}>
            <Icon>≡</Icon> Orders
          </NavLink>
        </div>
      </aside>
      {isOpen ? <button className={styles.backdrop} type="button" onClick={onClose} aria-label="Close sidebar" /> : null}
    </>
  );
}

