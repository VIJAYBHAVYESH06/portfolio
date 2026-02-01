import { motion } from "framer-motion";

const skills = [
  { name: "Python", level: 90 },
  { name: "SQL", level: 85 },
  { name: "Machine Learning", level: 60 },
  { name: "Power BI", level: 75 },
  { name: "Tableau", level: 80 },
  { name: "HTML/CSS", level: 85 },
];

export default function Skills() {
  return (
    <section className="px-10 py-16 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-8">Skills</h2>
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name}>
            <p className="text-gray-300 mb-1">{skill.name}</p>
            <div className="bg-gray-800 h-4 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="h-4 bg-blue-600 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
