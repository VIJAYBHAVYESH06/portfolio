import { motion } from "framer-motion";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import About from "../components/About";
import Timeline from "../components/Timeline";
import ResumeButton from "../components/ResumeButton";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="px-10 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h1 className="text-5xl font-bold mb-4">
            Vijay Bhavyesh Koduri
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            B.Tech CSBS @ BVRIT Narsapur | Data Analysis & Machine Learning Enthusiast
          </p>
        </motion.div>
      </section>

      <ResumeButton />

      <About />
      <Timeline />

      {/* PROJECTS */}
      <section className="px-10 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-10 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Python",
            "SQL",
            "Data Analysis",
            "Machine Learning",
            "Power BI",
            "Tableau",
            "HTML",
            "CSS",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center
                         hover:border-blue-500 hover:scale-105 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
