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

          {/* Left Side */}
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-6xl font-bold text-blue-500 dark:text-blue-400 shadow-xl transition-colors duration-500">
              CK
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