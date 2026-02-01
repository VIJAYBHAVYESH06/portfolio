import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow-lg"
    >
      <h3 className="text-xl font-semibold mb-2">
        {project.title}
      </h3>
      <p className="text-gray-400 mb-5">
        {project.shortDesc}
      </p>

      <Link
        to={`/project/${project.id}`}
        className="inline-block text-blue-400 hover:text-blue-300 transition"
      >
        View Details →
      </Link>
    </motion.div>
  );
}
