import Link from "next/link";
import { DUMMY_NEWS } from "../../dummy_data";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.content}>
      <header className={styles.header}>
        <h1>Welcome to NetNews</h1>
        <p>Your source for the latest updates and breaking news</p>
      </header>
      <main>
        <ul className={styles.newsContainer}>
          {DUMMY_NEWS.map((newsItem) => (
            <li key={newsItem.id}>
              <Link href={`/news/${newsItem.slug}`}>
                <img
                  src={`/images/news/${newsItem.image}`}
                  alt={newsItem.title}
                />
                <span>{newsItem.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}