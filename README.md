# Maendelo Project Showcase App

## Problem

Creative agencies and individual developers need an effective way to present their completed projects to potential clients, collaborators, and other audiences. However, displaying project information in a simple, organized, and accessible format can be challenging.

A static portfolio makes it difficult to update project information as new work is completed. There is also a need for an easy way to find specific projects without manually browsing through an entire collection.

The Maendelo Project Showcase App addresses these challenges by providing a responsive platform where users can dynamically add projects, view their work, and search through their portfolio.

## Overview

Maendelo Project Showcase App provides a simple and elegant way to display completed projects in one place. Users can add projects dynamically through an interactive form and quickly find specific projects using the built-in search functionality.

The application focuses on reusable React components, effective state management, responsive design, and a clean user experience.

## Features

- **Project Display:** View a collection of projects with their titles and descriptions.
- **Add New Projects:** Submit a form to add new projects dynamically without refreshing the page.
- **Project Search:** Search projects by title or description.
- **Real-time Updates:** Newly added projects immediately appear in the project list.
- **Form Validation:** Prevents empty project submissions and trims unnecessary whitespace.
- **Responsive Design:** Adapts to mobile, tablet, and desktop screen sizes.
- **Reusable Components:** Organized React components make the application easier to maintain and extend.
- **Accessible Interface:** Includes form labels, keyboard-friendly controls, and helpful feedback messages.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building reusable user interface components |
| Vite | Development server and build tooling |
| JavaScript (ES6+) | Application logic and interactions |
| Tailwind CSS | Responsive styling and layout |
| HTML5 | Application structure |
| CSS3 | Global styling |

## Project Structure

```text
maendeleo-projects/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Project.jsx
│   │   ├── ProjectForm.jsx
│   │   ├── ProjectList.jsx
│   │   └── SearchProjects.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git
- A code editor such as Visual Studio Code

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/dev-nyatike/maendeleo-projects-showcase.git
```

**2. Navigate into the project directory**

```bash
cd maendeleo-projects-showcase
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Vite will display a local development URL in your terminal, usually:

```text
http://localhost:5173
```

Open the URL in your browser to use the application.

## How to Use the Application

### 1. View Projects

When the application loads, you will see the existing projects displayed in the project listing section.

Each project contains:

- Project title
- Project description
- Project number

### 2. Add a Project

1. Navigate to the Add a New Project form.
2. Enter a project title.
3. Enter a project description.
4. Click the **Add Project** button.
5. The new project will appear at the top of the project list.

Both fields are required.

### 3. Search Projects

1. Locate the search field above the project list.
2. Enter a project title or a word from its description.
3. The project list will automatically display matching results.
4. Clear the search field to display all projects again.

## Application Architecture

The application follows a component-based architecture.

### Component Responsibilities

| Component | Responsibility |
|---|---|
| `App.jsx` | Main parent component and shared state management |
| `Navbar.jsx` | Displays application branding |
| `ProjectForm.jsx` | Handles project creation and form validation |
| `SearchProjects.jsx` | Handles project search input |
| `ProjectList.jsx` | Renders the collection of matching projects |
| `Project.jsx` | Displays an individual project |

### State Management

React's `useState` hook manages the application's shared data in `App.jsx`.

Two main state variables are used:

- `projects`: Stores the collection of project objects.
- `searchTerm`: Stores the current search input.

The application uses props and callback functions to communicate between parent and child components.

The `useMemo` hook is used to calculate the filtered project list based on the current projects and search term.

## Available Scripts

Run these commands from the project directory:

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |

## Current Limitations

- Projects are stored in React component state and are not permanently saved.
- Refreshing the browser resets the project list to its initial sample data.
- The application does not currently use a backend API or database.
- Project images, editing, and deletion are not currently implemented.

## Future Improvements

Potential enhancements include:

- Integrating a backend API and database for permanent project storage.
- Adding project editing and deletion functionality.
- Supporting project images and external project links.
- Adding user authentication.
- Implementing automated component and interaction tests.
- Adding project categories and filtering options.
- Deploying the application for public access.

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes with a descriptive message.
5. Push your branch and submit a pull request.

## Author

**Dev Nyatike**

[GitHub Profile](https://github.com/dev-nyatike)

Personal Project Showcase App

Built as part of the Moringa School Software Engineering program.

## License

This project is available for educational and personal use. A formal open-source license can be added if the project is distributed publicly.