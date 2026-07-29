import { useMemo, useState } from "react";
import { Analytics } from "@vercel/analytics/react";

import {
  categories,
  filterVisualisations,
  getVisualisationByPath,
  type Category,
  type Visualisation,
} from "./catalog";

function copyEmbedUrl(visualisation: Visualisation): Promise<void> {
  const url = new URL(visualisation.path, window.location.origin).href;
  return navigator.clipboard.writeText(url);
}

export default function App() {
  const [category, setCategory] = useState<Category>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const visibleVisualisations = useMemo(() => filterVisualisations(category), [category]);
  const embeddedVisualisation = getVisualisationByPath(window.location.pathname);

  if (embeddedVisualisation) {
    return (
      <main className="embed-shell">
        <iframe
          className="embed-frame"
          sandbox="allow-popups allow-scripts"
          src={embeddedVisualisation.embedPath}
          title={embeddedVisualisation.title}
        />
      </main>
    );
  }

  async function handleCopy(visualisation: Visualisation) {
    try {
      await copyEmbedUrl(visualisation);
      setCopiedSlug(visualisation.slug);
      window.setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      window.prompt("Copy this Notion embed URL", new URL(visualisation.path, window.location.origin).href);
    }
  }

  return (
    <>
        <main className="site-shell">
          <header className="masthead">
            <p className="eyebrow">Graham’s algorithm library</p>
            <div className="hero-grid">
              <div>
                <h1>See the state change.</h1>
                <p className="hero-copy">
                  Interactive traces for the exact queues, stacks, trees, graphs, and loops that
                  make algorithm patterns click.
                </p>
              </div>
              <p className="embed-note">
                <strong>Notion-ready</strong>
                <span>
                  Copy a visualisation URL, then paste it into a <code>/embed</code> block.
                </span>
              </p>
            </div>
          </header>

          <section className="library" aria-labelledby="library-heading">
            <div className="library-bar">
              <div>
                <p className="section-kicker">Browse by pattern</p>
                <h2 id="library-heading">Visualisations</h2>
              </div>
              <span className="count" aria-live="polite">
                {visibleVisualisations.length} shown
              </span>
            </div>

            <div className="category-bar" aria-label="Filter visualisations by category">
              {categories.map((item) => (
                <button
                  aria-pressed={category === item}
                  className="category-button"
                  key={item}
                  onClick={() => setCategory(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="visualisation-grid">
              {visibleVisualisations.map((visualisation) => (
                <article className="visualisation-card" key={visualisation.slug}>
                  <div
                    className={`trace-mark trace-mark--${visualisation.category.toLowerCase()}`}
                    aria-hidden="true"
                  >
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="card-content">
                    <div className="card-meta">
                      <span>{visualisation.category}</span>
                      <a href={visualisation.leetCodeUrl} rel="noreferrer" target="_blank">
                        {visualisation.sourceLabel ?? `LeetCode ${visualisation.leetCode}`} ↗
                      </a>
                    </div>
                    <h3>{visualisation.title}</h3>
                    <p>{visualisation.description}</p>
                    <ul className="tag-list" aria-label={`${visualisation.title} topics`}>
                      {visualisation.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="card-actions">
                      <a className="button button-primary" href={visualisation.path}>
                        Open visualisation <span aria-hidden="true">→</span>
                      </a>
                      <button
                        className="button button-secondary"
                        onClick={() => handleCopy(visualisation)}
                        type="button"
                      >
                        {copiedSlug === visualisation.slug ? "Copied URL" : "Copy Notion URL"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      <Analytics />
    </>
  );
}
