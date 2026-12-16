import { FiLock } from 'react-icons/fi';

const experiences = [
  {
    role: "Software Development Engineer",
    company: "PlatinumRx",
    location: "Bengaluru, India (On-site)",
    date: "Aug 2025 - Present",
    points: [
      "Reduced refund calculation errors by 40% by designing and implementing return-processing workflows for prepaid and cash-on-delivery orders.",
      "Built an order-cancellation configuration service with duplicate-order detection to support order-processing decisions.",
      "Implemented a dynamic coupon engine with global priority sorting and membership renewals using PRx coins."
    ]
  },
  {
    role: "SDE Intern",
    company: "Stealth E-commerce Startup",
    stealth: true,
    location: "India (Remote)",
    date: "May 2025 - Aug 2025",
    points: [
      "Built a multi-seller marketplace end to end using MongoDB, Express, React and Node.js, delivering listings, cart and checkout across separate user, seller and administrator workflows."
    ]
  }
];

const WorkExperience = () => (
  <section id="work">
    <h2 className="font-retro text-4xl mb-6 text-slate-100">Work Experience</h2>
    <div className="space-y-12">
      {experiences.map((job) => (
        <article key={job.company}>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="text-xl font-medium text-slate-100">
              {job.role}{' '}
              <span className="text-gray-400">
                @{job.company} {job.stealth && <FiLock aria-hidden="true" className="inline-block" size={14} />}
              </span>
            </h3>
            <span className="shrink-0 text-sm text-gray-400">{job.date}</span>
          </div>
          <p className="text-sm text-gray-400 mt-1 mb-4">{job.location}</p>
          <ul className="space-y-3 text-gray-300">
            {job.points.map((point) => (
              <li key={point} className="flex items-start">
                <span aria-hidden="true" className="text-yellow-400 mr-2">↳</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default WorkExperience;
