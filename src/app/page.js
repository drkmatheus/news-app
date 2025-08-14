import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.content}>
      <header className={styles.header}>
        <h1>Welcome to NetNews</h1>
        <p>Your source for the latest updates and breaking news</p>
      </header>
    </div>
  );
}
