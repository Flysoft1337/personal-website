"use client";

import type { ReactNode } from "react";
import LocalClock from "./LocalClock";
import { sections, type SectionId } from "@/lib/navigation";

export default function GlassWindow({
  active,
  content,
  onPanelScroll,
}: {
  active: SectionId;
  content: ReactNode[];
  onPanelScroll: (id: SectionId, top: number) => void;
}) {
  const current = sections.find((section) => section.id === active)!;
  return (
    <main className="glass-window" aria-label="Flysoft 个人主页">
      <div className="window-chrome">
        <div className="traffic-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="window-title">
          flysoft.top <span>/</span> {current.en}
        </span>
        <LocalClock />
      </div>
      <div className="window-body">
        {sections.map((section, index) => {
          return (
            <div
              key={section.id}
              id={`panel-${section.id}`}
              className="section-panel"
              tabIndex={-1}
              role="region"
              aria-label={section.label}
              data-inactive={active !== section.id ? "" : undefined}
              onScroll={(event) => {
                if (event.currentTarget.getClientRects().length)
                  onPanelScroll(section.id, event.currentTarget.scrollTop);
              }}
            >
              <span
                id={section.id}
                className="section-anchor"
                aria-hidden="true"
              />
              {content[index]}
            </div>
          );
        })}
      </div>
      <div className="window-status">
        <span>
          <span className="status-dot" />
          Full-Stack Developer
        </span>
        <span className="keyboard-hint">
          按 <kbd>1</kbd> — <kbd>6</kbd> 探索
        </span>
        <span>
          用想法连接代码与生活 <span aria-hidden="true">↗</span>
        </span>
      </div>
    </main>
  );
}
