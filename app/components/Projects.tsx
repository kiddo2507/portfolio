const projects = [
  {
    title: "The Cold Box",
    subtitle: "Smart inventory & food expiry management",
    tags: ["PM", "AI/ML", "Development"],
  },
  {
    title: "Prics",
    subtitle: "Pinterest-style image discovery platform",
    tags: ["Development", "Product"],
  },
  {
    title: "Drowsiness Detection",
    subtitle: "Real-time driver safety monitoring system",
    tags: ["AI/ML", "Product"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      {/* Heading */}
      <div className="mb-14">
        <p className="text-purple-700 font-semibold mb-3">
          Featured Work
        </p>

        <h2 className="text-4xl font-bold text-zinc-900">
          Projects & Case Studies
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group border border-zinc-200 rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition duration-300 cursor-pointer"
          >
            {/* Mockup */}
            <div className="h-64 bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
              <div className="w-[80%] h-[70%] rounded-2xl bg-white shadow-xl border border-zinc-200" />
            </div>

            {/* Content */}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-zinc-900">
                {project.title}
              </h3>

              <p className="mt-3 text-zinc-600 leading-7">
                {project.subtitle}
              </p>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-3">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <button className="mt-8 text-purple-700 font-semibold group-hover:translate-x-1 transition">
                View Case Study →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}