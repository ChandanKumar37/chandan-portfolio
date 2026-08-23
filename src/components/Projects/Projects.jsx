import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white py-24 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-blue-500 dark:text-blue-400 mb-16">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              tech={project.tech}
              github={project.github}
              live={project.live}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;