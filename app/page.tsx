import Portfolio from "@/components/Portfolio";
import HomeSection from "@/components/sections/HomeSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <noscript>
        <style>{`
      .portfolio-shell { height: auto; min-height: 100vh; overflow: visible; }
      .portfolio-shell .glass-window { flex: none; max-height: none; }
      .portfolio-shell .glass-window .window-body > .section-panel { display: block; height: auto; overflow: visible; }
      .portfolio-shell .section-panel + .section-panel { border-top: 1px solid var(--line); }
      .portfolio-shell .home-feeds, .portfolio-shell .contact-email-action { display: none; }
      .portfolio-shell .dock { position: sticky; bottom: 12px; z-index: 10; }
    `}</style>
      </noscript>
      <Portfolio
        content={[
          <HomeSection key="home" />,
          <AboutSection key="about" />,
          <SkillsSection key="skills" />,
          <ProjectsSection key="projects" />,
          <BlogSection key="blog" />,
          <ContactSection key="contact" />,
        ]}
      />
    </>
  );
}
