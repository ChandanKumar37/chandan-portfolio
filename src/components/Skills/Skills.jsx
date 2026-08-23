import skills from "../../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white py-24 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-blue-500 dark:text-blue-400 mb-12">
          My Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:bg-blue-500 hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold">
                {skill}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;