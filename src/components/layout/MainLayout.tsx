import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import styles from "./MainLayout.module.css";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.mainContent}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
