function Project({ project, index }) {
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex gap-4 rounded-xl border border-slate-100 bg-white p-4 transition duration-200 hover:border-indigo-100 hover:shadow-md sm:gap-5 sm:p-5">
      <div
        aria-hidden="true"
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 text-xl font-bold text-indigo-700 transition group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white sm:h-20 sm:w-20"
      >
        {projectNumber}
      </div>

      <div className="min-w-0 flex-1 self-center">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Project {projectNumber}
        </p>

        <h3 className="break-words text-lg font-bold text-slate-900 sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-2 break-words text-sm leading-6 text-slate-600 sm:text-base">
          {project.description}
        </p>
      </div>
    </article>
  );
}

export default Project;