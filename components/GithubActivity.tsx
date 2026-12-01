"use client";

import { useRemoteData } from "@/hooks/useRemoteData";
import { readEvents } from "@/lib/feed-types";

export default function GithubActivity() {
  const { data, status, retry } = useRemoteData("/api/github", readEvents);

  return (
    <section
      className="feed-panel"
      aria-labelledby="activity-heading"
      aria-busy={status === "loading"}
    >
      <div className="feed-heading">
        <h2 id="activity-heading">GitHub 动态</h2>
        <a
          href="https://github.com/Flysoft1337"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="在 GitHub 查看 Flysoft 的公开动态"
        >
          GitHub ↗
        </a>
      </div>
      {data && data.length > 0 ? (
        <ul className="feed-list">
          {data.slice(0, 5).map((event, index) => (
            <li key={`${event.repo}-${event.type}-${event.time}-${index}`}>
              <a
                className="feed-item"
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="feed-symbol" aria-hidden="true">
                  {event.type === "push"
                    ? "↗"
                    : event.type === "pr"
                      ? "⇌"
                      : "+"}
                </span>
                <div className="feed-copy">
                  <p className="feed-title">{event.message}</p>
                  <p className="feed-meta">
                    {event.repo} ·{" "}
                    <time dateTime={event.time}>{timeAgo(event.time)}</time>
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="feed-empty" role="status">
          {status === "loading"
            ? "正在读取公开动态…"
            : status === "error"
              ? "公开动态暂时无法读取。"
              : "最近暂无公开动态。"}
          {status === "error" && (
            <button className="feed-retry" type="button" onClick={retry}>
              重试
            </button>
          )}
        </p>
      )}
    </section>
  );
}

function timeAgo(value: string) {
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - Date.parse(value)) / 60_000),
  );
  if (minutes < 1) return "刚刚";
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  return `${Math.floor(hours / 24)} 天前`;
}
