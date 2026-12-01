"use client";

import Image from "next/image";
import { useState } from "react";
import { useRemoteData } from "@/hooks/useRemoteData";
import { readTracks, type Track } from "@/lib/feed-types";

function TrackCover({ track }: { track: Track }) {
  const [failed, setFailed] = useState(false);
  return track.cover && !failed ? (
    <Image
      src={`${track.cover}${track.cover.includes("?") ? "&" : "?"}param=80y80`}
      alt=""
      width={38}
      height={38}
      className="feed-cover"
      onError={() => setFailed(true)}
    />
  ) : (
    <span className="feed-symbol feed-cover" aria-hidden="true">
      ♫
    </span>
  );
}

export default function MusicStatus() {
  const { data, status, retry } = useRemoteData("/api/music", readTracks);

  return (
    <section
      className="feed-panel"
      aria-labelledby="music-heading"
      aria-busy={status === "loading"}
    >
      <div className="feed-heading">
        <h2 id="music-heading">本周常听</h2>
        <a
          href="https://music.163.com/#/user/home?id=1754951328"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="在网易云音乐查看 Flysoft 的主页"
        >
          网易云 ↗
        </a>
      </div>
      {data && data.length > 0 ? (
        <ul className="feed-list">
          {data.slice(0, 5).map((track) => (
            <li key={track.id}>
              <a
                className="feed-item"
                href={`https://music.163.com/song?id=${track.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <TrackCover track={track} />
                <div className="feed-copy">
                  <p className="feed-title">{track.name}</p>
                  <p className="feed-meta">{track.artist}</p>
                </div>
                <span className="feed-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="feed-empty" role="status">
          {status === "loading"
            ? "正在读取最近常听…"
            : status === "error"
              ? "听歌记录暂时无法读取。"
              : "本周暂无公开听歌记录。"}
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
