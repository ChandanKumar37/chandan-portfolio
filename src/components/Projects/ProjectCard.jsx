import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({
  title,
  description,
  tech,
  github = "#",
  live = "#",
}) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl hover:-translate-y-2 hover:shadow-blue-500/30 transition-all duration-300 border border-slate-300 dark:border-slate-700">

      {/* Project Icon */}
      <div className="text-5xl text-center mb-4">
        📁
      </div>

      {/* Project Title */}
      <h3 className="text-2xl font-bold text-blue-500 dark:text-blue-400 text-center mb-4">
        {title}
      </h3>

      {/* Project Description */}
      <p className="text-slate-600 dark:text-gray-300 text-center mb-6 leading-7">
        {description}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {tech.map((item) => (
          <span
            key={item}
            className="bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 border border-blue-500 hover:bg-blue-500 hover:text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          <FaExternalLinkAlt />
          Live Demo
        </a>
      </div>

    </div>
  );
}

export default ProjectCard;