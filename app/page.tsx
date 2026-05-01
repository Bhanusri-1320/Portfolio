import AboutMe from "./aboutMe";
import TechStack from "./techStack";
import WorkExperience from "./workExperience";
import Projects from "./projects";
import GetInTouch from "./getInTouch";

export default function Home() {
  return (
    <div className="grid gap-10 max-w-7xl mx-auto px-20 py-8 text-base leading-7 bg-[#0B1020] min-h-screen text-gray-300">
      <header className="backdrop-blur-md bg-white/5 border border-violet-400/20 rounded-2xl px-8 py-5 grid grid-cols-2 items-center shadow-[0_0_20px_rgba(168,85,247,0.15)]">
        <h1 className="text-2xl font-black bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
          Bhanusri
        </h1>
        <div className="flex gap-6 justify-end text-sm font-medium text-violet-200">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
        </div>
      </header>

      <section className="rounded-3xl border border-violet-400/20 bg-white/5 backdrop-blur-md p-10 shadow-[0_0_30px_rgba(168,85,247,0.12)]">
        <h3 className="text-violet-300 text-lg">Hi, I'm</h3>

        <h1 className="text-6xl md:text-7xl font-black tracking-tight bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent inline-block">
          Bhanusri
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          Full Stack Developer
        </h2>

        <p className="mt-4 text-lg text-gray-300 max-w-3xl">
          Passionate Full Stack Developer focused on building scalable web
          applications and robust backend systems.
        </p>
      </section>

      <AboutMe />
      <TechStack />
      <WorkExperience />
      <Projects />
      <GetInTouch />
    </div>
  );
}
