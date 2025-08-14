import { NewsList } from "@/components/NewsList/NewsList";
import { getNewsForYear } from "@/lib/news";

export default function FilteredNewsPage({ params }) {
  const newsYear = params.year;
  const filteredNews = getNewsForYear(newsYear);
  return (
    <div style={{ paddingBottom: "3rem" }}>
      <NewsList news={filteredNews} />
    </div>
  );
}
