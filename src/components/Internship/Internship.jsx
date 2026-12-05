import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

function Internship() {
  return (
    <section
      id="internship"
      className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white py-24 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            Internship Experience
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>

          <p className="mt-5 text-slate-600 dark:text-gray-400">
            Practical industry experience and professional learning.
          </p>
        </motion.div>

        {/* Internship Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-blue-600 p-4 rounded-full text-white">
              <FaBriefcase size={22} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Data Annotation Intern
              </h3>

              <p className="text-blue-500 font-semibold">
                KoiReader Technologies 
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 mb-6 text-slate-600 dark:text-gray-300">
            <span className="flex items-center gap-2">
              <FaCalendarAlt />
              Oct 2025 – Jan 2026
            </span>

            <span className="flex items-center gap-2">
              <FaMapMarkerAlt />
              Remote
            </span>
          </div>

          <ul className="list-disc pl-6 space-y-3 text-slate-700 dark:text-gray-300">
            <li>
              Annotated and labeled datasets to support machine learning models.
            </li>

            <li>
              Ensured high-quality and accurate data by following annotation guidelines.
            </li>

            <li>
              Collaborated with the team to improve annotation consistency and efficiency.
            </li>

            <li>
              Worked with structured and unstructured datasets for AI applications.
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default Internship;