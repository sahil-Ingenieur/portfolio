import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'Portfolio Dashboard',
    description:
      'A responsive investment-portfolio demo with valuation summaries, performance history, searchable holdings, and loading/error recovery.',
    stack: [
      'React',
      'TypeScript',
      'TanStack Query',
      'TanStack Table',
      'Recharts',
    ],
    href: '/projects/portfolio-dashboard/case-study',
  },
  {
    title: 'Shoji UI',
    description:
      'A pre-release design system that turns a Zod schema into a validated form and a form into a themed page, built on IBM Carbon.',
    stack: [
      'React',
      'TypeScript',
      'Carbon',
      'Zod',
      'React Hook Form',
      'Storybook',
      'Playwright',
    ],
    href: '/projects/shoji-ui/case-study',
  },
  {
    title: 'Living Pokédex',
    description:
      'An animated Pokédex built on PokéAPI, with searchable browsing, themed detail views, sprite modes, and motion-aware interactions.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Framer Motion',
    ],
    href: '/projects/living-pokedex/case-study',
  },
]

export default function Projects() {
  return (
    <section aria-labelledby="projects-heading">
      <header className="border-b border-[var(--color-border)] pb-8 sm:pb-10">
        <h1
          id="projects-heading"
          className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl"
        >
          Projects
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
          Independent work in front-end engineering, design systems,
          and interactive interfaces.
        </p>
      </header>

      <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            stack={project.stack}
            href={project.href}
          />
        ))}
      </div>
    </section>
  )
}