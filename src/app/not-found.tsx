import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container not-found">
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>Let&apos;s reconnect.</h1>
      <p>
        This page isn&apos;t part of the current ecosystem. Explore our
        capabilities or return home.
      </p>
      <Link className="button" href="/">
        Return home
      </Link>
    </section>
  );
}
