import { GoArrowUpRight } from "react-icons/go";

const Section = ({ title, items, columns = false }) => (
  <section>
    <h2 className="font-retro text-4xl mb-6 text-slate-100">{title}</h2>
    <ul className={columns ? "grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8" : "space-y-6"}>
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="font-medium">
            {item.link ? (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:text-yellow-400 transition-colors">
                {item.title}
                <GoArrowUpRight aria-hidden="true" className="ml-1" />
              </a>
            ) : item.title}
          </h3>
          {item.date && <p className="text-sm text-gray-400">{item.date}</p>}
          <p className="text-gray-300">{item.description}</p>
          {item.details && (
            <details className="group mt-2">
              <summary className="inline-block cursor-pointer list-none text-sm text-yellow-400 hover:underline">
                <span className="group-open:hidden">See more ▼</span>
                <span className="hidden group-open:inline">See less ▲</span>
              </summary>
              {item.technologies && <p className="mt-2 text-sm text-gray-400">{item.technologies.replace(/[()]/g, '')}</p>}
              <ul className="list-disc ml-5 mt-2 text-sm text-gray-300 space-y-1">
                {item.details.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </details>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default Section;
