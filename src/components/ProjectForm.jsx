import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      setError("Please provide both a project title and description.");
      return;
    }

    const newProject = {
      id: globalThis.crypto?.randomUUID?.() ?? `project-${Date.now()}`,
      title: trimmedTitle,
      description: trimmedDescription,
    };

    onAddProject(newProject);

    setTitle("");
    setDescription("");
    setError("");
  }

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      aria-labelledby="add-project-heading"
    >
      <div className="mb-6">
        <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Your portfolio
        </span>

        <h2
          id="add-project-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Add a new project
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Share something you've created. Add a title and a short description
          to showcase your work.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="project-title"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Project title
          </label>

          <input
            id="project-title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setError("");
            }}
            placeholder="e.g. Personal Portfolio Website"
            maxLength={80}
            required
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />

          <p className="mt-1 text-right text-xs text-slate-400">
            {title.length}/80 characters
          </p>
        </div>

        <div>
          <label
            htmlFor="project-description"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Project description
          </label>

          <textarea
            id="project-description"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setError("");
            }}
            placeholder="Describe what you built, the problem it solves, and the technologies you used..."
            rows={4}
            maxLength={500}
            required
            className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />

          <p className="mt-1 text-right text-xs text-slate-400">
            {description.length}/500 characters
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 active:scale-[0.99] sm:w-auto"
        >
          <span aria-hidden="true" className="text-xl leading-none">+</span>
          Add project
        </button>
      </form>
    </section>
  );
}

export default ProjectForm;