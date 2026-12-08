import { useMemo, useState } from "react";

import Navbar from "./components/Navbar";
import ProjectForm from "./components/ProjectForm";
import SearchProjects from "./components/SearchProjects";
import ProjectList from "./components/ProjectList";

const initialProjects = [
  {
    id: "project-1",
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio website built to showcase my skills, experience, and completed projects.",
  },
  {
    id: "project-2",
    title: "E-commerce Website",
    description:
      "An online shopping platform where customers can explore products and enjoy a simple shopping experience.",
  },
  {
    id: "project-3",
    title: "Task Management App",
    description:
      "A productivity application designed to help users organize tasks, manage priorities, and stay productive.",
  },
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  function handleAddProject(newProject) {
    setProjects((currentProjects) => [
      newProject,
      ...currentProjects,
    ]);
  }

  const filteredProjects = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return projects;
    }

    return projects.filter((project) => {
      return (
        project.title.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search)
      );
    });
  }, [projects, searchTerm]);

  return (
    <div id="home" className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-8">
          <ProjectForm onAddProject={handleAddProject} />

          <section
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            aria-labelledby="projects-heading"
          >
            <div className="border-b border-slate-200 p-5 sm:p-6">
              <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                    Explore the work
                  </p>

                  <h2
                    id="projects-heading"
                    className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
                  >
                    My projects
                  </h2>
                </div>

                <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
                  {projects.length}{" "}
                  {projects.length === 1 ? "project" : "projects"}
                </span>
              </div>

              <SearchProjects
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />

              <p
                className="mt-3 text-sm text-slate-500"
                aria-live="polite"
              >
                Showing {filteredProjects.length} of {projects.length}{" "}
                {projects.length === 1 ? "project" : "projects"}
              </p>
            </div>

            <ProjectList
              projects={filteredProjects}
              searchTerm={searchTerm}
            />
          </section>

          <footer className="pb-4 pt-2 text-center text-sm text-slate-400">
            Maendeleo@2026
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;