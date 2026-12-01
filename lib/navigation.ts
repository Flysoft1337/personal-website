export const sections = [
  { id: "home", label: "首页", en: "Overview" },
  { id: "about", label: "关于", en: "About" },
  { id: "skills", label: "技能", en: "Toolkit" },
  { id: "projects", label: "项目", en: "Selected work" },
  { id: "blog", label: "博客", en: "Journal" },
  { id: "contact", label: "联系", en: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function isSection(value: string): value is SectionId {
  return sections.some((section) => section.id === value);
}

export function isEditingTarget(target: EventTarget | null) {
  return (
    target instanceof Element &&
    Boolean(
      target.closest(
        "input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='textbox']",
      ),
    )
  );
}
