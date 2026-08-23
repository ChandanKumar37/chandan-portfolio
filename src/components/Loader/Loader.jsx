import { FaLaptopCode } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

function Loader() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-all duration-500 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Glowing Logo */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-blue-500 blur-2xl opacity-40 animate-pulse"></div>

        <div className="relative bg-blue-600 p-6 rounded-full shadow-2xl">
          <FaLaptopCode className="text-5xl text-white animate-bounce" />
        </div>
      </div>

      {/* Name */}
      <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
        Chandan Kumar
      </h1>

      <p
        className={`mt-3 text-lg ${
          darkMode ? "text-gray-400" : "text-gray-600"
        }`}
      >
        Software Engineer • Backend Developer
      </p>

      {/* Animated Dots */}
      <div className="flex gap-2 mt-8">
        <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>
        <span
          className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></span>
        <span
          className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.4s" }}
        ></span>
      </div>

      <p
        className={`mt-6 text-sm ${
          darkMode ? "text-gray-500" : "text-gray-500"
        }`}
      >
        Loading Portfolio...
      </p>
    </div>
  );
}

export default Loader;