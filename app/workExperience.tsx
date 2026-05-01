const experiences = [
  {
    title: "Associate Software Engineer",
    company: "Proclink Consulting Services LLP",
    duration: "Dec 2024 – Present",
    location: "Hyderabad, IN",
    logo: "/mpc-logo.png",
    points: [
      "Customized WordPress & WooCommerce features using PHP, JavaScript, AJAX, and MySQL.",
      "Implemented OTP-based registration/login and customized WooCommerce email templates.",
      "Worked on performance optimization, debugging, and feature enhancements.",
      "Delivered gifting features with custom logic tailored to business requirements.",
    ],
    current: true,
  },
  {
    title: "Graduate Engineer Trainee",
    company: "Proclink Consulting Services LLP",
    duration: "May 2024 – Dec 2024",
    location: "Hyderabad, IN",
    logo: null,
    points: [
      "Trained in foundation courses covering SQL, JavaScript, HTML, CSS, and soft skills.",
      "Completed MEAN Stack training, focusing on full-stack web development using MongoDB, Express, Angular, and Node.js.",
    ],
    current: false,
  },
];

export default function WorkExperience() {
  return (
    <section
      id="experience"
      className="py-16 px-6 bg-gradient-to-br from-[#0f172a] to-[#1e293b]"
    >
      <h2 className="text-4xl font-bold text-center text-[#9b4de1] mb-12">
        Work Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-[#1f2937] to-[#2d3a47] shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            {/* Job Title, Company, Duration, Location */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-semibold text-white">
                  {exp.title}
                </h3>
                <p className="text-gray-300">{exp.company}</p>
                <p className="text-sm text-gray-500">{exp.duration}</p>
                <p className="text-sm text-gray-400">{exp.location}</p>
              </div>

              {/* Current Job Badge */}
              {exp.current && (
                <span className="text-xs text-white bg-[#9b4de1] py-1 px-2 rounded-full mt-2">
                  CURRENT
                </span>
              )}
            </div>

            {/* Points */}
            <ul className="list-disc ml-6 space-y-2 text-gray-300">
              {exp.points.map((p, i) => (
                <li key={i} className="text-sm">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
