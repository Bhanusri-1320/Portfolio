import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaDocker,
  FaAws,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";

const techStack = [
  { name: "React", icon: FaReact, color: "text-cyan-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "HTML", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-300" },
  { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
  { name: "AWS", icon: FaAws, color: "text-orange-400" },
  { name: "Docker", icon: FaDocker, color: "text-blue-400" },
];

export default function TechStack() {
  return (
    <section
      id="skills"
      className="rounded-3xl border border-violet-400/20 bg-white/5 backdrop-blur-md p-10 shadow-[0_0_30px_rgba(168,85,247,0.12)]"
    >
      <h2 className="text-3xl font-bold text-center text-white mb-12">
        Tech Stack
      </h2>

      {/* Tech Stack Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {techStack.map(({ name, icon: Icon, color }) => (
          <div
            key={name}
            className="group relative rounded-2xl p-6 
                       bg-gradient-to-br from-[#1f2937] to-[#111827]
                       border border-gray-800 backdrop-blur-md 
                       hover:scale-105 transition-all duration-300 
                       hover:border-gray-600"
          >
            {/* Glow effect */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 
                         group-hover:opacity-100 transition-all 
                         bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]"
            />

            <div className="relative z-10 flex flex-col items-center justify-center">
              <Icon
                className={`text-4xl mb-3 ${color} transition-all duration-300 group-hover:scale-110`}
              />
              <p className="text-sm tracking-wide text-gray-200">{name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
