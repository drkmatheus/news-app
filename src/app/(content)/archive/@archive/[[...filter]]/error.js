"use client";
export default function ErrorFilterPage({ error }) {
  return (
    <div style={{ paddingBottom: "2rem" }}>
      <h2>Error!</h2>
      <p>{error.message}</p>
    </div>
  );
}
