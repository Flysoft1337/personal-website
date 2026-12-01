import { NextResponse } from "next/server";
import { isRecord, type GithubEvent } from "@/lib/feed-types";

const cacheHeaders = {
  "Cache-Control":
    "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
};

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/users/Flysoft1337/events/public?per_page=20",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(8_000),
      },
    );
    if (!response.ok) throw new Error("GitHub unavailable");
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid GitHub response");

    const events: GithubEvent[] = [];
    for (const event of data) {
      if (events.length >= 5) break;
      if (
        !isRecord(event) ||
        event.public === false ||
        !isRecord(event.repo) ||
        typeof event.repo.name !== "string" ||
        !/^[\w.-]+\/[\w.-]+$/.test(event.repo.name) ||
        typeof event.created_at !== "string" ||
        !Number.isFinite(Date.parse(event.created_at)) ||
        !isRecord(event.payload)
      )
        continue;

      const payload = event.payload;
      const base = {
        repo: event.repo.name.replace(/^Flysoft1337\//, ""),
        time: event.created_at,
        url: `https://github.com/${event.repo.name}`,
      };

      if (event.type === "PushEvent") {
        const commits = Array.isArray(payload.commits) ? payload.commits : [];
        const lastCommit: unknown = commits.at(-1);
        const ref =
          typeof payload.ref === "string"
            ? payload.ref.replace(/^refs\/heads\//, "")
            : "";
        const message =
          isRecord(lastCommit) && typeof lastCommit.message === "string"
            ? lastCommit.message.split("\n")[0]
            : ref
              ? `推送到 ${ref}`
              : "推送了代码更新";
        events.push({ ...base, type: "push", message });
      } else if (event.type === "CreateEvent") {
        const refType =
          payload.ref_type === "repository"
            ? "仓库"
            : payload.ref_type === "tag"
              ? "标签"
              : "分支";
        const ref = typeof payload.ref === "string" ? ` ${payload.ref}` : "";
        events.push({
          ...base,
          type: "create",
          message: `创建了${refType}${ref}`,
        });
      } else if (
        event.type === "PullRequestEvent" &&
        payload.action === "opened" &&
        isRecord(payload.pull_request) &&
        typeof payload.pull_request.title === "string"
      ) {
        events.push({
          ...base,
          type: "pr",
          message: payload.pull_request.title,
        });
      }
    }

    return NextResponse.json({ events }, { headers: cacheHeaders });
  } catch {
    return NextResponse.json(
      { events: [], error: "unavailable" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
