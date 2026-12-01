import { Link } from 'react-router-dom'

const demoUrl = 'https://sahil-ingenieur.github.io/shoji-ui/'
const sourceUrl = 'https://github.com/sahil-Ingenieur/shoji-ui'
const storybookUrl =
  'https://sahil-ingenieur.github.io/shoji-ui/storybook/'

const stack = [
  'React',
  'TypeScript',
  'Carbon',
  'Zod',
  'React Hook Form',
  'Storybook',
  'Playwright',
]

export default function ShojiUI() {
  return (
    <article
      aria-labelledby="shoji-ui-title"
      className="mx-auto min-w-0 max-w-4xl"
    >
      <Link
        to="/projects"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none"
      >
        <span aria-hidden="true">←</span>
        All projects
      </Link>

      <header className="mt-6 border-b border-[var(--color-border)] pb-10">
        <p className="text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-[var(--color-accent)]">
          Independent project
        </p>

        <h1
          id="shoji-ui-title"
          className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl"
        >
          Shoji UI
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
          Describe the form. Ship the page. A quiet, Japanese-inspired
          design system that turns a Zod schema into a validated form,
          and a form into a themed page.
        </p>

        <ul
          aria-label="Technologies used"
          className="mt-6 flex flex-wrap gap-2"
        >
          {stack.map((technology) => (
            <li
              key={technology}
              className="rounded-md border border-[var(--color-border)] px-2 py-1 text-[11px] leading-relaxed text-[var(--color-muted)]"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="action-row">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="button button--primary"
          >
            Open live demo
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={storybookUrl}
            target="_blank"
            rel="noreferrer"
            className="button button--secondary"
          >
            View Storybook
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="button button--secondary"
          >
            View source
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      <section
        aria-labelledby="shoji-ui-preview-heading"
        className="py-10"
      >
        <h2
          id="shoji-ui-preview-heading"
          className="text-2xl font-semibold leading-tight tracking-tight text-[var(--color-text)]"
        >
          Live preview
        </h2>

        <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
          The demo is built from Shoji UI’s own components and
          templates. Open it in a new tab for the full experience.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <iframe
            src={demoUrl}
            title="Shoji UI live demo"
            loading="lazy"
            className="block h-[560px] w-full border-0"
          />
        </div>

        <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
          If the preview does not load, use the live-demo link above.
        </p>
      </section>

      <footer className="border-t border-[var(--color-border)] pt-6">
        <Link
          to="/projects/shoji-ui/case-study"
          className="inline-flex min-h-11 items-center gap-3 rounded-sm text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none"
        >
          Read the case study
          <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </article>
  )
}