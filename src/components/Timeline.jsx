import { motion } from "framer-motion";

const timeline = [
  { year: "2021", event: "Started B.Tech CSBS @ BVRIT Narsapur" },
  { year: "2023", event: "Completed Cisco Data Analysis Certification" },
  { year: "2025", event: "Current projects: Asthma Detection, Data Dashboards" },
];

export default function Timeline() {
  return (
    <section className="px-10 py-16 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-8">Timeline</h2>
      <div className="flex flex-col border-l border-gray-700 ml-4">
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="mb-8 ml-6 relative"
          >
            <div className="absolute -left-5 top-1 w-3 h-3 bg-blue-500 rounded-full"></div>
            <p className="font-semibold">{item.year}</p>
            <p className="text-gray-400">{item.event}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
