import { DUMMY_NEWS } from "../../../dummy_data";
import { NewsList } from "@/components/NewsList/NewsList";

export default function NewsPage() {
  return (
    <>
      <h1>News page</h1>
      <NewsList news={DUMMY_NEWS} />
    </>
  );
}
