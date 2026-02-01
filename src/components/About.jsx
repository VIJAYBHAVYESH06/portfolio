import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="px-10 py-16 max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-semibold mb-6">About Me</h2>
      <p className="text-gray-400 mb-4">
        I am a B.Tech 3rd-year student in Computer Science & Business Systems at BVRIT Narsapur, with a CGPA of 8.51.
        I am passionate about <span className="text-blue-400 font-semibold">data science, data analysis, and machine learning</span>.
      </p>
      <p className="text-gray-400">
        I have completed a Cisco Data Analysis course and continuously work on building projects that combine <span className="text-blue-400 font-semibold">Python, SQL, Tableau, and Power BI</span> to gain insights from data. My goal is to develop solutions that are both efficient and meaningful.
      </p>
    </motion.section>
  );
}
