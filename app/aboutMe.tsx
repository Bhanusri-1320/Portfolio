export default function AboutMe() {
  return (
    <section
      id="about"
      className="rounded-3xl border border-violet-400/20 bg-white/5 backdrop-blur-md p-10 shadow-[0_0_30px_rgba(168,85,247,0.12)]"
    >
      <div className="flex gap-x-[100px] items-start">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <button className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition">
            View Projects
          </button>
        </div>

        <div className="max-w-2xl text-gray-300 text-lg">
          <p>
            I’m a passionate Full Stack Developer who enjoys building web
            applications. I work with modern frontend and backend technologies
            and keep improving through projects. I focus on writing clean code
            and understanding how everything fits together.
          </p>
        </div>
      </div>
    </section>
  );
}
