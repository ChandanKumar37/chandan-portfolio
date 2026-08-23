import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaAward } from "react-icons/fa";
import certifications from "../../data/certifications";

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white py-24 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            Certifications
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>

          <p className="mt-5 text-slate-600 dark:text-gray-400">
            Certifications that reflect my continuous learning journey.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {certifications.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <img
                src={certificate.image}
                alt={certificate.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <FaAward className="text-blue-500" />
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {certificate.title}
                  </h3>
                </div>

                <p className="text-slate-600 dark:text-gray-300 mb-6">
                  Issued by{" "}
                  <span className="font-semibold text-blue-500">
                    {certificate.issuer}
                  </span>
                </p>

                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
                >
                  View Certificate
                  <FaExternalLinkAlt size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;