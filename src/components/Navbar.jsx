function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-center px-5 py-6 sm:py-8"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-sm transition group-hover:bg-indigo-700">
            M
          </span>

          <span className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"> Maendeleo
            Project Showcase
          </span>
        </a>
      </nav>
    </header>
  );
}

export default Navbar;