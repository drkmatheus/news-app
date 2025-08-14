import { getAvailableNewsYears } from "@/lib/news";
import Link from "next/link";
import styles from "./page.module.css";

export default function ArchivePage() {
  const links = getAvailableNewsYears();

  return (
    <header>
      <nav>
        <ul className={styles.container}>
          {links.map((link) => (
            <li key={link}>
              <Link href={`/archive/${link}`}>{link}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
