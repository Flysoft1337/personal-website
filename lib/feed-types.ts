export interface GithubEvent {
  type: "push" | "pr" | "create";
  repo: string;
  message: string;
  time: string;
  url: string;
}

export interface Track {
  name: string;
  artist: string;
  cover: string;
  id: number;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readEvents(data: unknown): GithubEvent[] {
  if (!isRecord(data) || !Array.isArray(data.events))
    throw new Error("Invalid activity response");
  return data.events.filter(
    (event): event is GithubEvent =>
      isRecord(event) &&
      ["push", "pr", "create"].includes(String(event.type)) &&
      typeof event.repo === "string" &&
      typeof event.message === "string" &&
      typeof event.time === "string" &&
      Number.isFinite(Date.parse(event.time)) &&
      typeof event.url === "string" &&
      /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(event.url),
  );
}

export function readTracks(data: unknown): Track[] {
  if (!isRecord(data) || !Array.isArray(data.tracks))
    throw new Error("Invalid music response");
  return data.tracks.filter(
    (track): track is Track =>
      isRecord(track) &&
      typeof track.name === "string" &&
      typeof track.artist === "string" &&
      typeof track.cover === "string" &&
      typeof track.id === "number" &&
      Number.isSafeInteger(track.id) &&
      track.id > 0,
  );
}
