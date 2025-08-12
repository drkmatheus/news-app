import Link from "next/link";
import styles from "./styles.module.css";

export function MainHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <Link href={"/"}>
          <span className={styles.logo}>NetNews</span>
        </Link>
      </div>

      <ul className={styles.ul}>
        <li>
          <Link className={styles.a} href={"/news"}>
            News
          </Link>
        </li>
      </ul>
    </header>
  );
}