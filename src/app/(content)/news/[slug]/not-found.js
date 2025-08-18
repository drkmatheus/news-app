import Link from "next/link";

export default function NewsNotFoundPage() {
  return (
    <div className="error">
      <h1>The news you are searching doesn't exist</h1>
      <Link className="error_link" href={"/"}>
        Return to Home
      </Link>
    </div>
  );
}
