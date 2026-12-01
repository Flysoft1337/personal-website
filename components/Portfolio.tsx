"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Background from "@/components/Background";
import GlassWindow from "@/components/GlassWindow";
import Dock from "@/components/Dock";
import { isSection, type SectionId } from "@/lib/navigation";

export default function Portfolio({ content }: { content: ReactNode[] }) {
  const [section, setSection] = useState<SectionId | null>(null);
  const active = section ?? "home";
  const scrollPositions = useRef<Partial<Record<SectionId, number>>>({});
  const initialized = useRef(false);

  const navigate = useCallback((id: SectionId) => {
    const hash = `#${id}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    setSection(id);
    const panel = document.getElementById(`panel-${id}`);
    if (panel?.getClientRects().length) panel.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const readHash = () => {
      let hash = "";
      try {
        hash = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        // Malformed fragments use the overview, like any unknown section.
      }
      setSection(isSection(hash) ? hash : "home");
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  useLayoutEffect(() => {
    if (!section) return;
    const panel = document.getElementById(`panel-${section}`);
    if (!panel) return;
    panel.scrollTop = scrollPositions.current[section] ?? 0;
    if (initialized.current) panel.focus({ preventScroll: true });
    initialized.current = true;
  }, [section]);

  return (
    <div
      className="desktop portfolio-shell"
      data-ready={section ? "" : undefined}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          !(event.target instanceof Element)
        )
          return;

        const href = event.target.closest("a")?.getAttribute("href");
        if (!href?.startsWith("#")) return;
        const id = href.slice(1);
        if (!isSection(id)) return;

        event.preventDefault();
        navigate(id);
      }}
    >
      <Background />
      <a
        className="skip-link"
        href={`#panel-${active}`}
        onClick={(event) => {
          event.preventDefault();
          document.getElementById(`panel-${active}`)?.focus();
        }}
      >
        跳至正文
      </a>
      <header className="desktop-menubar" aria-label="站点标识">
        <a href="#home" className="desktop-brand">
          <span className="brand-symbol" aria-hidden="true">
            f.
          </span>
          Flysoft
          <span className="menubar-divider" />
          个人空间
        </a>
        <span className="desktop-caption">独立构建，持续探索。</span>
      </header>
      <GlassWindow
        active={active}
        content={content}
        onPanelScroll={(id, top) => {
          scrollPositions.current[id] = top;
        }}
      />
      <Dock active={active} onNavigate={navigate} />
      <footer className="desktop-footer">
        <span>© {new Date().getFullYear()} Flysoft</span>
        <span>Built with curiosity.</span>
      </footer>
    </div>
  );
}
