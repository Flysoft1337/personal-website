import Image from "next/image";
import GithubActivity from "@/components/GithubActivity";
import MusicStatus from "@/components/MusicStatus";
import avatar from "@/public/avatar.png";

export default function HomeSection() {
  return (
    <section className="section section-home" aria-labelledby="home-title">
      <div className="home-hero">
        <div className="hero-copy">
          <h1 id="home-title">
            你好，我是{" "}
            <span>
              Flysoft<span className="hero-period">。</span>
            </span>
          </h1>
          <p className="hero-description">
            我主要用 TypeScript 做 Web 全栈开发，也写 Windows 工具。这里可以看到我做过的项目、最近的 GitHub 动态和本周常听的歌。
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              查看项目 <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/Flysoft1337"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-quiet"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame">
            <Image
              src={avatar}
              alt="Flysoft 的 GitHub 头像"
              width={224}
              height={224}
              sizes="(max-height: 500px) and (orientation: landscape) 76px, (max-width: 600px) 62px, (max-width: 800px) 120px, (max-width: 900px) 150px, 196px"
              priority
            />
          </div>
        </div>
      </div>
      <div className="home-work">
        <div className="home-work-heading">
          <h2>精选项目</h2>
        </div>
        <div className="home-projects">
          <a href="#projects" className="home-project">
            <span className="project-emblem emblem-roam" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <path
                  d="m7 24 7-17h7l-7 17M10 16h12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="home-project-copy">
              <span className="home-project-name">RoamHub</span>
              <span className="home-project-description">
                独立产品
              </span>
            </span>
            <span className="project-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
      <div className="home-feeds">
        <GithubActivity />
        <MusicStatus />
      </div>
    </section>
  );
}
