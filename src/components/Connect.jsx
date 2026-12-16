import { GiArrowCursor } from "react-icons/gi";
import { links } from '../content';

const items = [
  ["gmail", links.email],
  ["linkedin", links.linkedin],
  ["x.com", links.x],
  ["github", links.github],
  ["book a call", links.call]
];

const Connect = () => (
  <section id="connect">
    <h2 className="font-retro text-4xl mb-6 text-slate-100">Connect</h2>
    <ul className="flex flex-wrap gap-x-8 gap-y-4 font-retro text-2xl text-gray-400">
      {items.map(([label, href]) => (
        <li key={label}>
          <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white transition-colors">
            {label}
            <GiArrowCursor aria-hidden="true" className="text-base" />
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Connect;
