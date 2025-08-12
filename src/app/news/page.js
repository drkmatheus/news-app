import Link from "next/link";

export default function NewsPage() {
  return (
    <>
      <h1>News page</h1>
      <main>
        <ul>
          <li>
            <Link href="/news/1">News 1</Link>
          </li>
          <li>
            <Link href="/news/2">News 2</Link>
          </li>
          <li>
            <Link href="/news/3">News 3</Link>
          </li>
        </ul>
      </main>
    </>
  );
}
