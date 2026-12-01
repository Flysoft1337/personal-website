const projects = [
  {
    name: "RoamHub",
    category: "独立产品",
    description: "我独立开发的产品。",
    tech: ["Kotlin", "JavaScript", "PHP"],
    href: null,
    icon: "m7 25 8-18h8l-8 18 M10 17h14",
  },
  {
    name: "Modern Image Viewer",
    category: "Windows 应用",
    description:
      "Windows 图片查看器。支持按文件夹浏览、缩放和全屏查看，也可以裁剪、标注和导出图片。",
    tech: ["C#", ".NET 10", "WPF"],
    href: "https://github.com/Flysoft1337/ModernImageViewer",
    icon: "M4 4h24v24H4z M4 22l7-7 6 6 4-4 7 7 M23 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  },
  {
    name: "frp-nest-panel",
    category: "开发工具",
    description:
      "基于 frp 的多用户管理面板。支持邀请码注册、管理 TCP 和 UDP 隧道，以及生成客户端配置。",
    tech: ["Rust", "Axum", "Vue 3", "PostgreSQL"],
    href: "https://github.com/Flysoft1337/frp-nest-panel",
    icon: "M11 4h10v8H11z M3 22h10v7H3z M19 22h10v7H19z M16 12v5 M8 22v-5h16v5",
  },
] as const;

export default function ProjectsSection() {
  return (
    <section
      className="section section-projects"
      aria-labelledby="projects-title"
    >
      <header className="section-header">
        <h2 className="section-heading" id="projects-title">
          我做过的项目
        </h2>
      </header>

      <ul className="project-grid" aria-label="项目作品">
        {projects.map((project) => (
          <li key={project.name}>
            <article className="project-card">
              <div className="project-card-header">
                <span className="project-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
                    <path
                      d={project.icon}
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="project-card-heading">
                  <h3 className="project-name">{project.name}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
              </div>
              <p className="project-description">{project.description}</p>
              <ul
                className="project-stack"
                aria-label={`${project.name} 技术栈`}
              >
                {project.tech.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <div className="project-card-footer">
                {project.href ? (
                  <a
                    className="text-link"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`查看 ${project.name} 源码`}
                  >
                    查看源码 <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="project-unavailable">暂无公开链接</span>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

    </section>
  );
}
