const Nav = () => (
  <nav aria-label="Main" className="sticky top-0 z-10 bg-black border-b border-gray-800">
    <div className="max-w-3xl mx-auto px-6 h-14 flex items-center gap-5 sm:gap-7 font-retro text-xl text-gray-400">
      <a href="#work" className="hover:text-white transition-colors">work</a>
      <a href="#projects" className="hover:text-white transition-colors">projects</a>
      <a href="#skills" className="hover:text-white transition-colors">skills</a>
      <a href="#connect" className="hover:text-white transition-colors">connect</a>
    </div>
  </nav>
);

export default Nav;
