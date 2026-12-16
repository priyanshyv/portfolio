import { SiRetroarch } from "react-icons/si";
import { CiLocationOn } from "react-icons/ci";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import DecryptedText from './DecryptedText';
import { links } from '../content';

const Header = () => (
  <header>
    <div className="flex items-center justify-between gap-4">
      <h1 className="font-retro text-6xl sm:text-7xl leading-none text-slate-100">
        <DecryptedText text="Priyansh Yadav" animateOn="view" revealDirection="center" />
      </h1>
      <SiRetroarch aria-hidden="true" className="shrink-0 text-4xl text-white" />
    </div>

    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
      <span>Software Development Engineer</span>
      <span className="flex items-center">
        <CiLocationOn aria-hidden="true" className="mr-1" />
        Bengaluru, India
      </span>
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center hover:underline">
        <span className="h-2.5 w-2.5 rounded-full bg-green-500 mr-2 animate-pulse" />
        Available for new opportunities
      </a>
    </div>

    <p className="mt-8 text-lg leading-relaxed text-gray-300">
      I build production returns, order and membership workflows at PlatinumRx, where my work reduced refund calculation errors by 40%. On my own time I build backend systems, load-test them and measure what each fix changes.
    </p>

    <div className="mt-8 flex flex-wrap gap-3 text-sm">
      <a href={links.email} className="inline-flex items-center gap-2 px-4 py-2 rounded bg-yellow-400 text-black font-medium hover:bg-yellow-300 transition-colors">
        <FiMail aria-hidden="true" /> Email me
      </a>
      <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded border border-gray-700 hover:border-white transition-colors">
        <FiGithub aria-hidden="true" /> GitHub
      </a>
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded border border-gray-700 hover:border-white transition-colors">
        <FiLinkedin aria-hidden="true" /> LinkedIn
      </a>
    </div>
  </header>
);

export default Header;
