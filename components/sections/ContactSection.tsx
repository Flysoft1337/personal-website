"use client";

import { useEffect, useRef, useState } from "react";

const email = "Flysoft1337@gmail.com";
const contacts = [
  { label: "邮箱", value: email, href: `mailto:${email}` },
  {
    label: "Telegram",
    value: "@Flysoft1337",
    href: "https://t.me/Flysoft1337",
  },
  { label: "Discord", value: "flysoft" },
  {
    label: "GitHub",
    value: "Flysoft1337",
    href: "https://github.com/Flysoft1337",
  },
];

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState("");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  async function copyEmail() {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("邮箱已复制");
    } catch {
      setCopyStatus("复制失败，请选中上方邮箱手动复制");
    }
    resetTimer.current = setTimeout(() => setCopyStatus(""), 5000);
  }

  return (
    <section
      className="section section-contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-layout">
        <header className="contact-copy">
          <h2 className="section-heading" id="contact-title">
            联系我
          </h2>
          <p className="section-intro">
            想聊技术、交流产品想法，或谈合作，可以通过邮件、Telegram、Discord 或 GitHub 联系我。
          </p>
        </header>
        <div className="contact-channels">
          <ul className="contact-list" aria-label="联系方式">
            {contacts.map(({ label, value, href }) => {
              const external = href?.startsWith("https://");
              const details = (
                <>
                  <span className="contact-label">{label}</span>
                  <span className="contact-value">{value}</span>
                </>
              );

              return (
                <li key={label}>
                  {href ? (
                    <a
                      className="contact-row"
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {details}
                      <span className="contact-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <div className="contact-row">{details}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="contact-email-action">
            <button className="text-link" type="button" onClick={copyEmail}>
              复制邮箱 <span aria-hidden="true">⧉</span>
            </button>
            <p className="copy-status" role="status" aria-live="polite">
              {copyStatus}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
