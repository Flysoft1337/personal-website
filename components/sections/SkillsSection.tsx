const skillGroups = [
  {
    category: "前端",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "HTML / CSS",
    ],
  },
  {
    category: "后端与数据",
    skills: ["Node.js", "REST API", "MySQL", "Laravel", "Prisma"],
  },
  {
    category: "语言与平台",
    skills: [
      "JavaScript",
      "PHP",
      "Kotlin",
      "Dart / Flutter",
      "C / C++",
      "Python",
      "Shell",
      "Java",
    ],
  },
  {
    category: "开发与部署",
    skills: [
      "Git / GitHub",
      "GitHub Actions",
      "Linux",
      "Vercel",
      "Docker",
      "VS Code",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="section section-skills" aria-labelledby="skills-title">
      <header className="section-header">
        <h2 className="section-heading" id="skills-title">
          常用技术
        </h2>
        <p className="section-intro">
          我主要用 TypeScript 开发。界面用 React 和 Next.js，后端用 Node.js。
        </p>
      </header>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.category}>
            <div className="skill-category">
              <h3>{group.category}</h3>
            </div>
            <ul className="skill-names" aria-label={group.category}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="learning-note">
        <h3 className="eyebrow">当前在学</h3>
        <p>
          Rust <span aria-hidden="true">·</span> Go{" "}
          <span aria-hidden="true">·</span> gRPC{" "}
          <span aria-hidden="true">·</span> WebAssembly
        </p>
      </div>
    </section>
  );
}
