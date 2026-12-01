"use client";

import { motion, MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { sections, isEditingTarget, type SectionId } from "@/lib/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function HomeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  );
}
function AboutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}
function SkillsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
function ProjectsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}
function BlogIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
function ContactIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22 6 12 13 2 6" />
    </svg>
  );
}

const icons = [
  HomeIcon,
  AboutIcon,
  SkillsIcon,
  ProjectsIcon,
  BlogIcon,
  ContactIcon,
];

export default function Dock({
  active,
  onNavigate,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        isEditingTarget(event.target)
      )
        return;
      const index = Number(event.key) - 1;
      if (!/^[1-6]$/.test(event.key)) return;
      event.preventDefault();
      onNavigate(sections[index].id);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onNavigate]);

  return (
    <MotionConfig reducedMotion="user">
      <nav className="dock" aria-label="主要导航">
        {sections.map(({ id, label }, index) => {
          const Icon = icons[index];
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`dock-item${active === id ? " is-active" : ""}`}
              aria-current={active === id ? "page" : undefined}
              aria-keyshortcuts={String(index + 1)}
              title={`${label} · ${index + 1}`}
            >
              {active === id && (
                <motion.span
                  className="dock-active"
                  layoutId={reduced ? undefined : "dock-active"}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 440, damping: 36 }
                  }
                />
              )}
              <span className="dock-icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="dock-label">{label}</span>
              <span className="dock-dot" aria-hidden="true" />
            </a>
          );
        })}
      </nav>
    </MotionConfig>
  );
}
