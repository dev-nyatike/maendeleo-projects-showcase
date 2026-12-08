function SearchProjects({ searchTerm, onSearchChange }) {
  return (
    <div className="relative">
      <label htmlFor="search-projects" className="sr-only">
        Search projects
      </label>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400"
      >
        ⌕
      </span>

      <input
        id="search-projects"
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search projects by title or description..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
      />
    </div>
  );
}

export default SearchProjects;