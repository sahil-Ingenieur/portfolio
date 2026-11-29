import { useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import '../styles/home.css'

const selectedExperience = [
  {
    id: 'td-securities',
    employer: 'UST',
    clientLabel: 'Client',
    clients: 'TD Securities',
    title: 'Financial-document search and AI-assisted research.',
    description:
      'As the sole UI engineer, built the React frontend for a financial-document assistant used across North America and Europe. Shipped document search, AI summaries, source citations, charts, and conversation history, with Java API integration and accessibility fixes.',
  },
  {
    id: 'publicis-sapient',
    employer: 'Publicis Sapient',
    clientLabel: 'Clients',
    clients: 'BJ’s Restaurants and Albertsons',
    title: 'E-commerce and reusable UI systems.',
    description:
      'Built checkout, rewards, and promotions flows for BJ’s Restaurants’ React/Next.js rebuild, helping a five-person senior UI team launch before the holiday season. At Albertsons, contributed to and maintained a shared Storybook design system.',
  },
  {
    id: 'rbc',
    employer: 'Nityo InfoTech',
    clientLabel: 'Client',
    clients: 'RBC',
    title: 'Data-heavy banking interfaces.',
    description:
      'Shipped and maintained two internal React and TypeScript banking applications, including a capital-markets dashboard. Built mock APIs to test workflows before backend delivery and isolated filter-driven rerenders to improve interface performance.',
  },
]

const stack = [
  'React',
  'TypeScript',
  'TanStack Query',
  'TanStack Table',
  'Recharts',
]

export default function Home() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <>
      <Hero />

      <section
        id="selected-experience"
        aria-labelledby="selected-experience-heading"
        className="home-work"
      >
        <div className="home-section-heading">
          <h2
            id="selected-experience-heading"
            className="home-section-title"
          >
            Selected experience
          </h2>

          <span className="home-section-meta">
            Professional delivery
          </span>
        </div>

        <ul className="m-0 list-none divide-y divide-[var(--color-border)] p-0">
          {selectedExperience.map((experience, index) => (
            <li
              key={experience.id}
              className={[
                'grid min-w-0 gap-4 py-7',
                'md:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)]',
                'md:gap-10',
                index === 0 ? 'pt-0' : '',
                index === selectedExperience.length - 1
                  ? 'pb-0'
                  : '',
              ].join(' ')}
            >
              <div className="min-w-0">
                <p className="m-0 text-sm font-medium text-[var(--color-text)]">
                  {experience.employer}
                </p>

                <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  {experience.clientLabel}: {experience.clients}
                </p>
              </div>

              <div className="min-w-0">
                <h3 className="m-0 text-lg font-semibold leading-relaxed tracking-tight text-[var(--color-text)] sm:text-xl">
                  {experience.title}
                </h3>

                <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[var(--color-muted)]">
                  {experience.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="home-work"
      >
        <div className="home-section-heading">
          <h2
            id="selected-work-heading"
            className="home-section-title"
          >
            Selected independent projects
          </h2>

          <span className="home-section-meta">
            Independent project / 01
          </span>
        </div>

        <article
          className="home-project"
          aria-labelledby="portfolio-dashboard-title"
        >
          <div className="home-project__content">
            <p className="home-project__eyebrow">
              Financial interfaces
            </p>

            <h3
              id="portfolio-dashboard-title"
              className="home-project__title"
            >
              Portfolio Dashboard
            </h3>

            <p className="home-project__description">
              A clear view of portfolio value, performance, and
              individual holdings. Built with searchable data,
              responsive layouts, and loading/error recovery.
            </p>

            <ul
              aria-label="Technologies used"
              className="home-project__stack"
            >
              {stack.map((technology) => (
                <li
                  key={technology}
                  className="home-project__technology"
                >
                  {technology}
                </li>
              ))}
            </ul>

            <div className="home-project__actions">
              <Link
                to="/projects/portfolio-dashboard/case-study"
                className="button button--primary"
              >
                Read case study
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                to="/projects/portfolio-dashboard"
                className="button button--secondary"
              >
                View demo
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="home-project__note">
              Independent demonstration · Fictional portfolio data
            </p>
          </div>

          <Link
            to="/projects/portfolio-dashboard/case-study"
            aria-label="Read the Portfolio Dashboard case study"
            className="home-project__preview"
          >
            {imageFailed ? (
              <p className="home-project__fallback">
                Preview unavailable. Read the case study to explore
                the project.
              </p>
            ) : (
              <img
                src="/images/portfolio-dashboard.png"
                alt="Portfolio dashboard with valuation cards, a performance chart, and a holdings table."
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="home-project__image"
              />
            )}
          </Link>
        </article>
      </section>

      <section
        className="home-about"
        aria-labelledby="about-builder-title"
      >
        <div className="home-about__label">
          <p className="home-about__eyebrow">
            Why I build
          </p>
        </div>

        <div className="home-about__content">
          <h2
            id="about-builder-title"
            className="home-about__title"
          >
            I like making things real.
          </h2>

          <p>
            I’m drawn to the point where a complicated problem
            becomes something someone can actually use. I care
            about clear interfaces, practical decisions, and
            seeing the work through.
          </p>

          <p>
            I’ve delivered under pressure and worked with technology
            I had to learn along the way. That’s what Ingenieur
            means to me: take ownership, understand what’s needed,
            and follow through on delivery.
          </p>
        </div>
      </section>
    </>
  )
}