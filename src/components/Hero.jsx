import Typed from "react-typed";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="px-10 py-16 text-center"
    >
      <h1 className="text-5xl font-bold mb-4">Vijay Bhavyesh Koduri</h1>
      <Typed
        strings={["Data Analyst", "Machine Learning Enthusiast", "Dashboard Developer"]}
        typeSpeed={50}
        backSpeed={30}
        loop
        className="text-xl text-gray-400"
      />
    </motion.section>
  );
}
