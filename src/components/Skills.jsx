import { skills } from '../content';

const Skills = () => (
  <section id="skills">
    <h2 className="font-retro text-4xl mb-6 text-slate-100">Skills</h2>
    <dl className="space-y-4">
      {skills.map((group) => (
        <div key={group.title} className="sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="text-gray-400">{group.title}</dt>
          <dd className="text-slate-200">{group.description}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
