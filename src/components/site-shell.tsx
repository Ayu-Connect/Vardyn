import Link from "next/link";
import { capabilities } from "@/content/site";
import { siteConfig } from "@/config/site";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-position">
          <Link href="/" className="brand">
            vardyn<span className="brand-labs">labs</span>
          </Link>
          <p>Engineered for what&apos;s next.</p>
          <p className="muted">
            Technology, intelligence and business transformation. Connected by
            design.
          </p>
        </div>
        <div>
          <h2>Capabilities</h2>
          {capabilities.map((c) => (
            <Link key={c.id} href={c.path}>
              {c.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Explore</h2>
          {[
            ["Industries", "/industries"],
            ["Our approach", "/approach"],
            ["Concept work", "/work"],
            ["Research & development", "/labs"],
            ["Insights", "/insights"],
            ["Company", "/company"],
            ["Spatial experience", "/experience"],
          ].map(([l, h]) => (
            <Link key={h} href={h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h2>Let&apos;s build next.</h2>
          <Link href="/contact">Start a conversation</Link>
          {siteConfig.email && (
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          )}
          {siteConfig.social.map((s) => (
            <a key={s.url} href={s.url} rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
          <p className="muted">
            Build. Automate.
            <br />
            Grow. Scale.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Vardyn Labs</span>
        <span>Independent thinking. Connected systems.</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
export function Conversion({ aegis = false }: { aegis?: boolean }) {
  return (
    <section className={`conversion ${aegis ? "aegis-tone" : ""}`}>
      <div className="container">
        <span className="eyebrow">YOUR NEXT CHAPTER</span>
        <h2>
          Let&apos;s build what&apos;s
          <br />
          next for your business.
        </h2>
        <div className="conversion-bottom">
          <p>
            Tell us where you are today and where you want to go. We&apos;ll
            help engineer the path forward.
          </p>
          <Link className="button" href="/contact">
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="page-intro container">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <div className="intro-copy">{children}</div>
    </section>
  );
}
