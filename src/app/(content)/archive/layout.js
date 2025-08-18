export default function ArchiveLayout({ archive, latest }) {
  return (
    <>
      <h1>News Archive</h1>
      <section style={{ borderBottom: "2px solid white" }}>{archive}</section>
      <section style={{ paddingTop: "3rem" }}>{latest}</section>
    </>
  );
}
