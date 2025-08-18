import Link from "next/link";
import styles from "../page.module.css";

export default function Home() {
  return (
    <div className={styles.content}>
      <header className={styles.header}>
        <h1>Welcome to NetNews</h1>
        <p style={{ marginBottom: "1rem" }}>
          Your source for the latest updates and breaking news
        </p>
        <Link
          style={{
            border: "1px solid white",
            padding: "0.4rem",
            borderRadius: "6px",
          }}
          href={"/news"}
        >
          Enter the site
        </Link>
      </header>
    </div>
  );
}
