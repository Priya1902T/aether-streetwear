import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1 className="page-title">404 / <em>Off the rail</em></h1>
      <Link href="/shop" className="text-button">Return to shop</Link>
    </main>
  );
}
