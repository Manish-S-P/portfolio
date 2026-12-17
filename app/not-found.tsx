import Link from "next/link";

export default function NotFound() {
  return (
    <main className="contact" style={{ minHeight: "100svh" }}>
      <div className="wrap">
        <h2>Page not found.</h2>
        <p className="lede">That page doesn&apos;t exist. The work is on the home page.</p>
        <div className="acts"><Link className="pill solid" href="/">Back home</Link></div>
      </div>
    </main>
  );
}
