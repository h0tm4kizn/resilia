import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import Logo from "../../components/ui/Logo";
import PublicNav from "../../components/public/PublicNav";
import { publicPages } from "./publicContent";

export default function PublicPage({ path }: { path: string }) {
  const page = publicPages[path];
  if (!page) return null;

  return (
    <div className="public-information-page">
      <PublicNav />
      <main>
        <div className="public-page-hero">
          <span className="section-kicker">{page.group}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="public-page-hero-actions">
            <Button href={page.ctaHref}>{page.cta}</Button>
            <Link className="text-link" to="/">
              Back to Resilia <ChevronRight size={15} strokeWidth={1.9} />
            </Link>
          </div>
        </div>
        <div className="public-page-body">
          <section className="public-page-purpose">
            <span className="section-kicker">Why it matters</span>
            <h2>{page.purpose}</h2>
          </section>
          <section className="public-page-columns">
            <article className="public-page-card">
              <span className="section-kicker">How it works</span>
              <ol>
                {page.how.map((step, index) => (
                  <li key={step}>
                    <b>0{index + 1}</b>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </article>
            <article className="public-page-card public-page-accent">
              <span className="section-kicker">Platform capabilities</span>
              <ul>
                {page.capabilities.map((capability) => (
                  <li key={capability}>
                    <Check size={17} />
                    {capability}
                  </li>
                ))}
              </ul>
            </article>
          </section>
          <section className="public-page-example">
            <span className="section-kicker">Fictional Philippine example</span>
            <p>{page.example}</p>
            <small>
              This scenario is for demonstration and does not represent a confirmed partnership or completed deployment.
            </small>
          </section>
          <section className="public-page-related">
            <div>
              <span className="section-kicker">Continue exploring</span>
              <h2>See how the pieces connect.</h2>
            </div>
            <div className="public-related-links">
              {page.related.map((related) => (
                <Link className="public-related-link" key={related} to={related}>
                  {publicPages[related]?.title ?? "Related page"}
                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer className="public-information-footer">
        <div>
          <Logo />
          <p>Connecting community challenges with academic knowledge for climate resilience.</p>
        </div>
        <div>
          <span>RESILIA is an academic frontend prototype.</span>
          <span>Designed for learning and research.</span>
        </div>
      </footer>
    </div>
  );
}
