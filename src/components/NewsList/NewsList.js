import Link from "next/link";
import styles from "./styles.module.css";

export function NewsList({ news }) {
  return (
    <ul className={styles.newsContainer}>
      {news.map((newsItem) => (
        <li key={newsItem.id}>
          <Link href={`/news/${newsItem.slug}`}>
            <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
            <span>{newsItem.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
