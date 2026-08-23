function About() {
  return (
    <section
      id="about"
      className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white py-24 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-blue-500 dark:text-blue-400 mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side - Developer Code Card */}
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-2xl bg-slate-900 dark:bg-slate-800 shadow-xl border border-slate-700 overflow-hidden">

              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-700">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-400"></span>

                <span className="ml-3 text-xs text-slate-400">
                  developer
                </span>
              </div>

              {/* Code */}
              <div className="p-6 text-sm md:text-base font-mono leading-7">

                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">developer</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-300">{"{"}</span>
                </p>

                <p className="pl-4">
                  <span className="text-blue-300">name:</span>{" "}
                  <span className="text-green-400">
                    "Chandan Kumar"
                  </span>
                  ,
                </p>

                <p className="pl-4">
                  <span className="text-blue-300">role:</span>{" "}
                  <span className="text-green-400">
                    "Software Engineer"
                  </span>
                  ,
                </p>

                <p className="pl-4">
                  <span className="text-blue-300">focus:</span>{" "}
                  <span className="text-green-400">
                    "Backend Development"
                  </span>
                  ,
                </p>

                <p className="pl-4">
                  <span className="text-blue-300">passion:</span>{" "}
                  <span className="text-green-400">
                    "Building Solutions"
                  </span>
                </p>

                <p>
                  <span className="text-yellow-300">{"};"}</span>
                </p>

                {/* Comment */}
                <p className="mt-5 text-slate-500 text-xs">
                  // Always learning. Always building.
                </p>

              </div>
            </div>
          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-3xl font-semibold mb-6">
              Who am I?
            </h3>

            <p className="text-slate-600 dark:text-gray-300 leading-8 mb-6">
              I'm Chandan Kumar, a Computer Science Engineering graduate
              passionate about software development and backend engineering.
              I enjoy solving real-world problems and building scalable,
              efficient applications.
            </p>

            <div className="space-y-3">

              <p>
                <span className="font-bold text-blue-500 dark:text-blue-400">
                  Education:
                </span>{" "}
                B.E in Computer Science Engineering
              </p>

              <p>
                <span className="font-bold text-blue-500 dark:text-blue-400">
                  University:
                </span>{" "}
                Chandigarh University
              </p>

              <p>
                <span className="font-bold text-blue-500 dark:text-blue-400">
                  Email:
                </span>{" "}
                chandankumar29100@email.com
              </p>

              <p>
                <span className="font-bold text-blue-500 dark:text-blue-400">
                  Location:
                </span>{" "}
                India
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;