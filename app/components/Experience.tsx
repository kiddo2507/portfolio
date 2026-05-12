const experiences = [
  {
    company: "Accenture",
    role: "Associate Software Engineer",
    period: "2024 - Present",
    desc:
      "Worked on SAP S2P data migration, stakeholder coordination, and large-scale enterprise workflows.",
  },
  {
    company: "RemoteState",
    role: "Project Manager Intern",
    period: "2023 - 2024",
    desc:
      "Led sprint planning, task prioritization, and cross-functional coordination across multiple projects.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-zinc-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-14">
          <p className="text-purple-700 font-semibold mb-3">
            Experience
          </p>

          <h2 className="text-4xl font-bold text-zinc-900">
            Professional Journey
          </h2>
        </div>

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="flex gap-6"
            >
              {/* Timeline Dot */}
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-purple-700" />
                {index !== experiences.length - 1 && (
                  <div className="w-[2px] flex-1 bg-zinc-300 mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="pb-10">
                <h3 className="text-2xl font-bold text-zinc-900">
                  {exp.company}
                </h3>

                <p className="text-purple-700 font-medium mt-1">
                  {exp.role}
                </p>

                <p className="text-sm text-zinc-500 mt-1">
                  {exp.period}
                </p>

                <p className="mt-4 text-zinc-600 leading-7 max-w-2xl">
                  {exp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}