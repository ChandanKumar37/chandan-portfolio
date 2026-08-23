function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Name & Profession */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Chandan Kumar
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Software Engineer • Backend Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">

            <a
              href="https://github.com/ChandanKumar37"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/chandankumar2910/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>

          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;