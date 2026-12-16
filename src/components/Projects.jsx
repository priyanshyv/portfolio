import { GoArrowUpRight } from "react-icons/go";
import { projects } from '../content';

const Projects = () => (
  <section id="projects">
    <h2 className="font-retro text-4xl mb-6 text-slate-100">Projects</h2>
    <div className="divide-y divide-gray-800 border-y border-gray-800">
      {projects.map((project) => (
        <article key={project.title} className="py-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-xl font-medium">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:text-yellow-400 transition-colors">
                {project.title}
                <GoArrowUpRight aria-hidden="true" className="ml-1" />
              </a>
            </h3>
            <span className="text-sm text-gray-400">{project.date}</span>
          </div>
          <p className="mt-1 text-gray-300">{project.description}</p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-5">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-gray-400">{metric.label}</dt>
                <dd className="font-retro text-4xl leading-none mb-1 text-yellow-400 whitespace-nowrap">
                  {metric.before && (
                    <span className="text-gray-500">
                      {metric.before} <span aria-hidden="true">→</span><span className="sr-only">to</span>{' '}
                    </span>
                  )}
                  {metric.after}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm text-gray-400">{project.technologies.replace(/[()]/g, '')}</p>

          <details className="group mt-3">
            <summary className="inline-block cursor-pointer list-none text-sm text-yellow-400 hover:underline">
              <span className="group-open:hidden">How it works ▼</span>
              <span className="hidden group-open:inline">Show less ▲</span>
            </summary>
            <ul className="list-disc ml-5 mt-3 space-y-2 text-gray-300">
              {project.details.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </details>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
