import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { motion } from "framer-motion";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="p-10 text-red-400">
        Project not found
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="px-10 py-16 max-w-4xl"
    >
      <h1 className="text-4xl font-bold mb-4">
        {project.title}
      </h1>

      <p className="text-gray-400 mb-8">
        {project.description}
      </p>

      {/* TECH STACK */}
      <h3 className="text-2xl font-semibold mb-4">
        Tech Stack
      </h3>

      <ul className="flex flex-wrap gap-3 mb-10">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="bg-gray-800 px-4 py-1 rounded-full text-sm
                       border border-gray-700"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* ACTION BUTTONS */}
      <div className="flex gap-6">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 bg-gray-800 rounded-lg
                       hover:bg-gray-700 transition"
          >
            GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 bg-blue-600 rounded-lg
                       hover:bg-blue-500 transition"
          >
            Live Demo
          </a>
        )}
      </div>
    </motion.section>
  );
}
