export default function Navbar() {
  return (
    <nav className="w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <a href="">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-purple-700 text-white flex items-center justify-center font-bold text-lg">
            YP
          </div>
          <div>
            <h1 className="font-semibold text-zinc-900">
              Priya Nagasai
            </h1>
            <p className="text-xs text-zinc-500">
              Aspiring Product Manager
            </p>
          </div>
        </div>
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <a href="#projects" className="hover:text-purple-700 transition">
            Projects
          </a>

          <a href="#experience" className="hover:text-purple-700 transition">
            Experience
          </a>

          <a href="#skills" className="hover:text-purple-700 transition">
            Skills
          </a>

          <a href="#contact" className="hover:text-purple-700 transition">
            Contact
          </a>
        </div>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          className="px-5 py-2 rounded-xl bg-purple-700 text-white text-sm font-medium hover:bg-purple-800 transition"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}