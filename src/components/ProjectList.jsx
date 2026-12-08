import Project from "./Project";

function ProjectList({ projects, searchTerm }) {
  if (projects.length === 0) {
    return (
      <div className="px-5 py-16 text-center sm:px-8">
        <div
          aria-hidden="true"
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl"
        >
          {searchTerm ? "⌕" : "✦"}
        </div>

        <h3 className="text-lg font-bold text-slate-900">
          {searchTerm ? "No matching projects" : "No projects yet"}
        </h3>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
          {searchTerm
            ? "Try another search term to find what you're looking for."
            : "Your portfolio is waiting. Add your first project using the form above."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4 sm:p-6">
      {projects.map((project, index) => (
        <Project
          key={project.id}
          project={project}
          index={index}
        />
      ))}
    </div>
  );
}

export default ProjectList;