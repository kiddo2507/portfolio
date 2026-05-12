const skillGroups = [
  {
    title: "Product",
    skills: [
      "Product Thinking",
      "User Research",
      "Sprint Planning",
      "Stakeholder Management",
      "Agile",
      "Roadmapping",
    ],
  },
  {
    title: "Development",
    skills: [
      "Next.js",
      "Flutter",
      "MongoDB",
      "Firebase",
      "React",
      "Node.js",
    ],
  },
  {
    title: "AI / ML",
    skills: [
      "Computer Vision",
      "CNN",
      "OpenCV",
      "TensorFlow",
      "Image Processing",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Jira",
      "Confluence",
      "Figma",
      "GitHub",
      "Postman",
      "SAP",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-zinc-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-purple-700 font-semibold mb-3">
            Skills & Tools
          </p>

          <h2 className="text-4xl font-bold text-zinc-900">
            What I Work With
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="bg-white border border-zinc-200 rounded-3xl p-8"
            >
              <h3 className="text-xl font-bold text-zinc-900 mb-6">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}