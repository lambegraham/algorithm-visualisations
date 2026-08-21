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
            <div className="utility-row">
              <p className="wordmark"><span aria-hidden="true">›_</span> algorithm visualisations</p>
              <p className="utility-status"><span aria-hidden="true"></span> 15 interactive traces</p>
            </div>
            <div className="hero-grid">
              <div>
                <p className="eyebrow">A learning debugger for DSA</p>
                <h1>Trace the<br /><em>state change.</em></h1>
                <p className="hero-copy">
                  Step through the exact queue, stack, heap, graph, or window state that makes an
                  algorithm click.
                </p>
              </div>
              <aside className="trace-preview" aria-label="Example trace state">
                <div className="preview-topline">
                  <span>live trace</span>
                  <span>step 5 / 7</span>
                </div>
                <div className="preview-array" aria-label="Example input values">
                  <span>1</span><span>2</span><span>1</span><span>0</span><span className="active">4</span><span>2</span><span>6</span>
                </div>
                <div className="preview-state">
                  <p><span>deque</span><strong>[4@4]</strong></p>
                  <p><span>window max</span><strong>4</strong></p>
                </div>
              </aside>
            </div>
            <p className="embed-note">
              <strong>Notion-ready</strong>
              <span>Copy a visualisation URL and paste it into a <code>/embed</code> block.</span>
            </p>
          </header>

          <section className="library" aria-labelledby="library-heading">
            <div className="library-bar">
              <div>
                <p className="section-kicker">Choose a pattern</p>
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
                        Open trace <span aria-hidden="true">→</span>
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
