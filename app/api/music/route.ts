import { NextResponse } from "next/server";
import { isRecord, type Track } from "@/lib/feed-types";

const UID = "1754951328";

function safeCover(value: unknown): string {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value.replace(/^http:/, "https:"));
    return url.protocol === "https:" &&
      ["p1.music.126.net", "p2.music.126.net"].includes(url.hostname)
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

export async function GET() {
  try {
    const response = await fetch(
      `https://music.163.com/api/v1/play/record?uid=${UID}&type=1`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(8_000) },
    );
    if (!response.ok) throw new Error("Music unavailable");
    const data: unknown = await response.json();
    if (!isRecord(data) || data.code !== 200 || !Array.isArray(data.weekData)) {
      throw new Error("Invalid music response");
    }

    const tracks: Track[] = [];
    for (const item of data.weekData) {
      if (tracks.length >= 5) break;
      if (!isRecord(item) || !isRecord(item.song)) continue;
      const song = item.song;
      if (
        typeof song.name !== "string" ||
        typeof song.id !== "number" ||
        !Number.isSafeInteger(song.id) ||
        song.id <= 0
      )
        continue;
      const artists = Array.isArray(song.ar)
        ? song.ar
            .filter(isRecord)
            .map((artist) => artist.name)
            .filter((name): name is string => typeof name === "string")
        : [];
      tracks.push({
        id: song.id,
        name: song.name,
        artist: artists.join(" / ") || "未知歌手",
        cover: isRecord(song.al) ? safeCover(song.al.picUrl) : "",
      });
    }

    return NextResponse.json(
      { tracks },
      {
        headers: {
          "Cache-Control":
            "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { tracks: [], error: "unavailable" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
