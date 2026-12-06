"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container not-found">
      <span className="eyebrow">SOMETHING INTERRUPTED THIS VIEW</span>
      <h1>Let&apos;s try that again.</h1>
      <p>
        The page could not finish loading. You can retry or use the navigation
        to explore another part of the website.
      </p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
