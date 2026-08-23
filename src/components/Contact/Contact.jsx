import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");

    emailjs
      .sendForm(
        "service_5jk4cbs",      // Replace
        "template_mui155r",     // Replace
        form.current,
        "9gjOEdOC-DpKA-9zX"       // Replace
      )
      .then(
        () => {
          setLoading(false);
          setSuccess("✅ Message sent successfully!");
          form.current.reset();
          setTimeout(() => {
  setSuccess("");
}, 5000);
        },
        () => {
          setLoading(false);
          setSuccess("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white py-24 transition-colors duration-500"
    >
      <div className="max-w-4xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-500 dark:text-blue-400 mb-12">
          Contact Me
        </h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-4 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none border border-slate-300 dark:border-slate-700 focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-4 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none border border-slate-300 dark:border-slate-700 focus:border-blue-500"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            required
            className="w-full p-4 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none border border-slate-300 dark:border-slate-700 focus:border-blue-500"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <p className="mt-4 font-medium">
              {success}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}

export default Contact;