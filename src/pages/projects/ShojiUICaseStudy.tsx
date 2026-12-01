import { Link } from 'react-router-dom'

const demoUrl = 'https://sahil-ingenieur.github.io/shoji-ui/'
const sourceUrl = 'https://github.com/sahil-Ingenieur/shoji-ui'
const storybookUrl =
  'https://sahil-ingenieur.github.io/shoji-ui/storybook/'

const decisions = [
  {
    title: 'Wrap Carbon rather than imitate it',
    description:
      'Carbon already provides accessible behaviour, focus handling, and established interaction patterns. Shoji UI remaps its tokens so Carbon components can be re-themed without Sass.',
    tradeoff:
      'This keeps the system grounded in a maintained foundation, but means Shoji UI inherits Carbon’s component model and constraints.',
  },
  {
    title: 'Use one engine behind two form APIs',
    description:
      'A shared Zod and React Hook Form engine powers both <SchemaForm> and the composable <Form>, <FormField>, and <SubmitButton> API.',
    tradeoff:
      'Teams can start with a schema-driven form and move to explicit JSX when they need layout control, while validation behaviour stays consistent.',
  },
  {
    title: 'Make the page part of the system',
    description:
      'Shoji UI includes <AppShell>, seven page templates, and components for common interface patterns, rather than stopping at individual inputs and buttons.',
    tradeoff:
      'This increases the surface area to maintain, but reduces the repeated work teams would otherwise rebuild around forms.',
  },
  {
    title: 'Treat quality checks as product work',
    description:
      'The project includes unit and component tests, Playwright end-to-end tests, an axe accessibility scan across pages and themes, dependency auditing, CodeQL scanning, and Dependabot updates.',
    tradeoff:
      'These checks add setup and maintenance work, but make the library safer for other people to depend on.',
  },
]

const delivered = [
  'Fifteen Carbon-based components, including form controls, navigation, feedback, and overlay patterns.',
  'A schema-driven form API and a composable form API backed by the same Zod and React Hook Form engine.',
  'An application shell with header, responsive navigation, footer, and skip link.',
  'Seven templates: sign in, sign up, settings, dashboard, empty state, error page, and multi-step form.',
  'Washi and Sumi themes, with runtime token overrides and nested theme scopes.',
  'A public Storybook, automated tests, accessibility scanning, and CI checks.',
]

const limitations = [
  'Shoji UI is pre-release and is not yet published to npm.',
  'The component set is intentionally focused; it does not attempt to cover every product interface pattern.',
  'The visual builder and CLI are future work, not current features.',
  'The demo demonstrates the library, but it is not a production application.',
]

const sectionHeadingClass =
  'text-2xl font-semibold leading-tight tracking-tight text-[var(--color-text)]'

const paragraphClass =
  'mt-4 text-base leading-7 text-[var(--color-muted)]'

const textLinkClass =
  'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none'

const listClass =
  'mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-[var(--color-muted)] marker:text-[var(--color-accent)]'

export default function ShojiUICaseStudy() {
  return (
    <article
      aria-labelledby="case-study-title"
      className="mx-auto min-w-0 max-w-3xl"
    >
      <Link to="/projects" className={textLinkClass}>
        <span aria-hidden="true">←</span>
        All projects
      </Link>

      <header className="mt-6 border-b border-[var(--color-border)] pb-10 sm:pb-12">
        <p className="text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-[var(--color-accent)]">
          Case study / Independent project
        </p>

        <h1
          id="case-study-title"
          className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl"
        >
          Shoji UI
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
          Describe the form. Ship the page. A quiet, Japanese-inspired
          design system that turns a Zod schema into a validated form,
          and a form into a themed page.
        </p>

        <dl className="mt-8 grid gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm sm:grid-cols-3 sm:p-6">
          <div className="min-w-0">
            <dt className="text-[var(--color-muted)]">Role</dt>
            <dd className="mt-2 font-medium leading-relaxed text-[var(--color-text)]">
              Product design & front-end engineering
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="text-[var(--color-muted)]">Status</dt>
            <dd className="mt-2 font-medium leading-relaxed text-[var(--color-text)]">
              Pre-release
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="text-[var(--color-muted)]">Foundation</dt>
            <dd className="mt-2 font-medium leading-relaxed text-[var(--color-text)]">
              IBM Carbon
            </dd>
          </div>
        </dl>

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

      <div className="space-y-10 py-10 sm:space-y-12 sm:py-12">
        <section aria-labelledby="problem-heading">
          <h2 id="problem-heading" className={sectionHeadingClass}>
            The problem
          </h2>

          <p className={paragraphClass}>
            Most design systems provide buttons and inputs, then leave
            the harder work to the team using them: forms, validation,
            page shells, and the interface around them. Those are the
            parts teams rebuild repeatedly, and inconsistencies there
            can create avoidable accessibility and usability problems.
          </p>

          <p className={paragraphClass}>
            Shoji UI is built around a different premise: the repeated
            work should arrive finished. A schema should produce a
            validated form, and a form should be able to become a
            complete themed page.
          </p>
        </section>

        <section aria-labelledby="approach-heading">
          <h2 id="approach-heading" className={sectionHeadingClass}>
            The approach
          </h2>

          <p className={paragraphClass}>
            The visual direction follows the idea of a shoji screen:
            calm surfaces, generous space, soft light, and hairline
            structure. The implementation is deliberately restrained so
            the system can support a product without imposing a strong
            visual identity on it.
          </p>

          <p className={paragraphClass}>
            The system wraps IBM Carbon rather than recreating its
            behaviour. It remaps Carbon tokens into Shoji UI’s own
            theming model, while adding forms, shells, templates, and
            an integrated quality workflow.
          </p>
        </section>

        <section aria-labelledby="architecture-heading">
          <h2 id="architecture-heading" className={sectionHeadingClass}>
            Architecture
          </h2>

          <p className={paragraphClass}>
            Shoji UI is a React and TypeScript library built with Vite.
            It uses Carbon for accessible component foundations, Zod for
            schema validation, React Hook Form for form state, and
            Storybook for component documentation.
          </p>

          <pre
            tabIndex={0}
            aria-label="Architecture diagram, horizontally scrollable on smaller screens"
            className="mt-5 max-w-full overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-xs leading-7 text-[var(--color-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] sm:p-6 sm:text-sm"
          >
            <code>{`Zod schema + field metadata
                    ↓
            Shared form engine
                    ↓
     SchemaForm  ·  Form / FormField / SubmitButton
                    ↓
Carbon-based components
                    ↓
AppShell + page templates
                    ↓
ThemeProvider (Washi / Sumi)`}</code>
          </pre>
        </section>

        <section aria-labelledby="decisions-heading">
          <h2 id="decisions-heading" className={sectionHeadingClass}>
            Decisions & tradeoffs
          </h2>

          <div className="mt-6 space-y-8">
            {decisions.map((decision) => (
              <div key={decision.title}>
                <h3 className="text-lg font-medium leading-relaxed tracking-tight text-[var(--color-text)]">
                  {decision.title}
                </h3>

                <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">
                  {decision.description}
                </p>

                <p className="mt-4 border-l-2 border-[var(--color-accent)] pl-4 text-sm leading-7 text-[var(--color-muted)]">
                  <span className="font-medium text-[var(--color-text)]">
                    Tradeoff:
                  </span>{' '}
                  {decision.tradeoff}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="delivered-heading">
          <h2 id="delivered-heading" className={sectionHeadingClass}>
            What the project demonstrates
          </h2>

          <ul className={listClass}>
            {delivered.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="limitations-heading">
          <h2 id="limitations-heading" className={sectionHeadingClass}>
            Scope & limitations
          </h2>

          <ul className={listClass}>
            {limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-6 text-sm leading-7 text-[var(--color-muted)]">
            This is an independent project. It is not client work and
            is not affiliated with or endorsed by IBM.
          </p>
        </section>

        <footer className="border-t border-[var(--color-border)] pt-6">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-3 rounded-sm text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none"
          >
            Try the live demo
            <span aria-hidden="true">→</span>
          </a>
        </footer>
      </div>
    </article>
  )
}