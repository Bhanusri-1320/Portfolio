export default function Contact() {
  return (
    <section
      className="py-16 px-6 bg-gradient-to-br from-[#0f172a] to-[#1e293b]"
      id="contact"
    >
      <h2 className="text-3xl font-bold text-center text-[#9b4de1] mb-6">
        Get In Touch
      </h2>

      <p className="text-gray-300 mb-8 max-w-xl mx-auto text-center">
        I’m open to opportunities, collaborations, and full-stack development
        roles. Feel free to reach out anytime!
      </p>

      <div className="space-y-3 text-gray-300 text-center">
        <p>📧 Email: gangadevibhanusri@gmail.com</p>
        <p>📱 Phone: +91-XXXXXXXXXX</p>
        <p>
          🔗 LinkedIn:{" "}
          <a
            className="text-[#9b4de1] hover:text-[#7a2cb1] transition duration-200"
            href="#"
          >
            Your Profile
          </a>
        </p>
        <p>
          💻 GitHub:{" "}
          <a
            className="text-[#9b4de1] hover:text-[#7a2cb1] transition duration-200"
            href="#"
          >
            Your Profile
          </a>
        </p>
      </div>

      {/* Optional button */}
      <div className="mt-8 text-center">
        <a
          href="mailto:gangadevibhanusri@gmail.com"
          className="bg-[#9b4de1] text-white px-6 py-3 rounded-lg hover:bg-[#7a2cb1] transition duration-300"
        >
          Say Hello 👋
        </a>
      </div>
    </section>
  );
}
