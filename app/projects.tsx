const projects = [
  {
    title: "Movie Ticket Booking System",
    description:
      "Full-stack application with admin and user roles, authentication, and movie management features.",
    tech: "Angular, Node.js",
    link: "#",
  },
  {
    title: "Quiz Application",
    description:
      "Interactive quiz platform with scoring system and real-time leaderboard functionality.",
    tech: "React.js, Node.js",
    link: "#",
  },
  {
    title: "Recipe Cookbook Website",
    description:
      "Recipe management platform allowing users to view, add, and organize recipes with categories.",
    tech: "Angular",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-16 px-6 bg-gradient-to-br from-[#0f172a] to-[#1e293b]"
    >
      <h2 className="text-4xl font-bold text-center text-[#9b4de1] mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-[#1f2937] to-[#2d3a47] shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-[rgba(59,130,246,0.2)] opacity-0 group-hover:opacity-100 transition duration-300" />

            <h3 className="text-2xl font-semibold text-white">
              {project.title}
            </h3>
            <p className="text-gray-300 mt-4">{project.description}</p>
            <p className="text-sm text-blue-500 mt-3">{project.tech}</p>

            <a
              href={project.link}
              className="absolute bottom-6 right-6 text-sm text-[#9b4de1] hover:text-[#7a2cb1] transition duration-200"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
