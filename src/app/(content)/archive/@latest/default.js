import { NewsList } from "@/components/NewsList/NewsList";
import { getLatestNews } from "@/lib/news";

export default function LatestNewsPage() {
  const latestNews = getLatestNews();
  return (
    <>
      <h1 style={{ paddingBottom: "2rem" }}>Latest News</h1>
      <NewsList news={latestNews} />
    </>
  );
}
