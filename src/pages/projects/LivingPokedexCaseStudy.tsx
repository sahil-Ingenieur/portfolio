import { Link } from 'react-router-dom'

const demoUrl =
  'https://living-poke-ggc949grk-ingeneur.vercel.app/'
const sourceUrl = 'https://github.com/sahil-Ingenieur/Living-pokeDex'

const decisions = [
  {
    title: 'Normalize the API into typed models',
    description:
      'A small service wraps PokéAPI and normalizes responses into typed summary and detail models. A separate resolver chooses the appropriate sprite for each viewing mode.',
    tradeoff:
      'This adds a translation layer, but keeps API shapes out of the interface and makes sprite selection easier to reason about.',
  },
  {
    title: 'Load the Pokédex incrementally',
    description:
      'TanStack Query handles caching, request deduplication, and loading and error states. The grid loads 24 Pokémon at a time with infinite scroll rather than fetching the full National Pokédex up front.',
    tradeoff:
      'This keeps the first view responsive, but means the interface must handle additional loading and error states as the user scrolls.',
  },
  {
    title: 'Guard expensive sorting',
    description:
      'Sorting by height, weight, or base stats requires data for every Pokémon. The app limits those sorts to filtered lists of 300 or fewer Pokémon.',
    tradeoff:
      'This prevents one sort action from triggering requests for more than a thousand Pokémon, but means full-dex sorting is not available.',
  },
  {
    title: 'Use motion where the assets allow it',
    description:
      'Framer Motion handles entrances and animated stat bars. CSS keyframes handle idle motion and particles using transforms and opacity. A manual toggle and the system reduced-motion preference both disable nonessential animation.',
    tradeoff:
      'This keeps motion broadly available without pretending that static artwork can become fully animated.',
  },
]

const delivered = [
  'Browse the National Pokédex in a responsive card grid with infinite scroll.',
  'Search by name or Pokédex number; filter by type and generation; sort by number, name, height, weight, or base stat total.',
  'Detail pages with animated stat bars, abilities, height and weight, Pokédex entry text, and evolution links.',
  'Sprite Theater with Cinematic, Animated, Retro, and Shiny viewing modes.',
  'Type-based theming across cards and detail pages, with 18 type colour themes.',
  'Particle and glow scenes for 11 Pokémon: Bulbasaur, Charmander, Charizard, Squirtle, Pikachu, Gengar, Eevee, Snorlax, Dragonite, Mewtwo, and Lugia.',
  'Favorites and recently viewed Pokémon stored locally.',
  'Compare mode for two Pokémon and a random-Pokémon discovery action.',
  'Loading, error, and empty states, plus reduced-motion support.',
]

const limitations = [
  'The project depends on PokéAPI and the sprite assets it exposes.',
  'Not every Pokémon has every sprite variant; unavailable modes are disabled and the app falls back to official artwork.',
  'There are no accounts, battle simulation, backend services, or offline support.',
  'Automated tests, a CI build check, and measured performance scores are future work.',
]

const sectionHeadingClass =
  'text-2xl font-semibold leading-tight tracking-tight text-[var(--color-text)]'

const paragraphClass =
  'mt-4 text-base leading-7 text-[var(--color-muted)]'

const textLinkClass =
  'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none'

const listClass =
  'mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-[var(--color-muted)] marker:text-[var(--color-accent)]'

export default function LivingPokedexCaseStudy() {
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
          Living Pokédex
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
          An animated homage to childhood Pokémon collecting: browse,
          search, inspect, and compare Pokémon through a themed,
          motion-aware interface.
        </p>

        <dl className="mt-8 grid gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm sm:grid-cols-3 sm:p-6">
          <div className="min-w-0">
            <dt className="text-[var(--color-muted)]">Role</dt>
            <dd className="mt-2 font-medium leading-relaxed text-[var(--color-text)]">
              Design & front-end engineering (solo)
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="text-[var(--color-muted)]">Scope</dt>
            <dd className="mt-2 font-medium leading-relaxed text-[var(--color-text)]">
              Animated Pokédex application
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="text-[var(--color-muted)]">Data</dt>
            <dd className="mt-2 font-medium leading-relaxed text-[var(--color-text)]">
              PokéAPI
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
            I grew up obsessed with Pokémon. Most Pokédex sites I found
            were plain tables of data, so I built one that feels more
            like a collection you want to look at. It is a React and
            TypeScript app on top of the free PokéAPI.
          </p>

          <p className={paragraphClass}>
            The goals were to make it visually rich, keep it simple to
            use with no accounts or setup, and ship it as a real
            deployed project rather than a tutorial demo.
          </p>
        </section>

        <section aria-labelledby="approach-heading">
          <h2 id="approach-heading" className={sectionHeadingClass}>
            The approach
          </h2>

          <p className={paragraphClass}>
            The interface leads with browsing and discovery. Visitors
            can search and filter the National Pokédex, open a themed
            detail view, inspect stats and evolution information, and
            switch between available sprite modes.
          </p>

          <p className={paragraphClass}>
            Type colour, ambient effects, and motion give the
            experience personality without turning every screen into a
            special effect. Motion can be reduced or disabled, and the
            interface remains usable when assets are unavailable.
          </p>
        </section>

        <section aria-labelledby="architecture-heading">
          <h2 id="architecture-heading" className={sectionHeadingClass}>
            Architecture
          </h2>

          <p className={paragraphClass}>
            The app uses React, TypeScript, Vite, Tailwind CSS, TanStack
            Query, Framer Motion, and React Router. PokéAPI supplies
            Pokémon data, official artwork, and sprites without an API
            key.
          </p>

          <pre
            tabIndex={0}
            aria-label="Architecture diagram, horizontally scrollable on smaller screens"
            className="mt-5 max-w-full overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-xs leading-7 text-[var(--color-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] sm:p-6 sm:text-sm"
          >
            <code>{`PokéAPI
   ↓
Typed API service
   ↓
TanStack Query cache
   ↓
Pokédex grid / detail pages
   ├─ Search, filters, sorting
   ├─ Sprite resolver
   ├─ Type theming
   └─ Framer Motion + CSS motion`}</code>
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
            This is an independent fan project using PokéAPI. It is not
            affiliated with or endorsed by Nintendo, Game Freak, or The
            Pokémon Company.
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