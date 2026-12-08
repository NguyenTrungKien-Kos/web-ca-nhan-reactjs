import { useState } from 'react'
import { projects } from '../data/portfolioData'

const FILTER_TAGS = ['All', ...new Set(projects.flatMap((project) => project.tags))]

function ProjectCard({ project }) {
  return (
    <li className="flex flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px]">
      <h3 className="mb-2 text-xl font-bold text-[#f9f9f9]">
        {project.title}
      </h3>

      <p className="mb-4 text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base">
        {project.description}
      </p>

      <ul
        aria-label={`Technologies used in ${project.title}`}
        className="mb-5 flex flex-wrap gap-2"
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-[#cb41c6]/60 bg-[#270d54]/85 px-3 py-0.5 text-xs font-medium text-[#f9f9f9]"
          >
            {tag}
          </li>
        ))}
      </ul>

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} project in a new tab`}
        className="group mt-auto block overflow-hidden rounded-lg border border-slate-300/20"
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105"
        />
      </a>
    </li>
  )
}

function ProjectsSection() {
  const [selectedTag, setSelectedTag] = useState('All')

  const filteredProjects =
    selectedTag === 'All'
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag))

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl px-4 py-12 md:py-16"
    >
      <h2
        id="projects-heading"
        className="mb-6 text-center text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl"
      >
        Projects
      </h2>

      <div
        id="filters"
        role="group"
        aria-label="Filter projects by technology"
        className="mb-8 flex flex-wrap items-center justify-center gap-3"
      >
        {FILTER_TAGS.map((tag) => {
          const isSelected = selectedTag === tag

          return (
            <button
              key={tag}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedTag(tag)}
              className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? 'border-[#e879f9] bg-[#a21caf] text-white shadow-[0_0_12px_rgba(203,65,198,0.45)]'
                  : 'border-slate-300/30 bg-[#1b073d]/80 text-[#f9f9f9] hover:border-[#cb41c6] hover:bg-[#270d54]'
              }`}
            >
              {tag}
            </button>
          )
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="text-center text-base text-[#f9f9f9]/85">
          No projects found for tag &ldquo;{selectedTag}&rdquo;.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default ProjectsSection