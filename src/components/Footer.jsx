const Footer = () => (
  <footer className="w-full py-6 border-t border-gray-800">
    <div className="max-w-3xl mx-auto px-6 flex justify-between items-center text-gray-400 text-sm">
      <p>Sit with your ambient ambition.</p>
      <p>{new Date().getFullYear()} <span className="text-lg font-thin">λ</span></p>
    </div>
  </footer>
);

export default Footer;
