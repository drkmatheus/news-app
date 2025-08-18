import Link from "next/link";
import styles from "./styles.module.css";
import { NavLink } from "../NavLink/NavLink";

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
          <NavLink href={"/news"}>News</NavLink>
        </li>
        <li>
          <NavLink href={"/archive"}>Archive</NavLink>
        </li>
      </ul>
    </header>
  );
}
