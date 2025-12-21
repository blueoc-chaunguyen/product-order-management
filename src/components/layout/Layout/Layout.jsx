import { Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import styles from "./Layout.module.css";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={styles.app}>
      <Header onToggleSidebar={() => setIsSidebarOpen((v) => !v)} />
      <div className={styles.body}>
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
      <footer className={styles.footer}>© {new Date().getFullYear()} OMS</footer>
    </div>
  );
}

