import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

// Execute the checked-in route and shared validators; only network/Next response
// boundaries are replaced. No server, network access, or test framework needed.
function compile(path) {
  return ts.transpileModule(
    readFileSync(new URL(`../${path}`, import.meta.url), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
}

const shared = { exports: {} };
runInNewContext(compile("lib/feed-types.ts"), shared);
const sources = {
  github: compile("app/api/github/route.ts"),
  music: compile("app/api/music/route.ts"),
};

async function request(
  source,
  { body, status = 200, failure, timeout = false, invalidJson = false } = {},
) {
  const calls = [];
  const timeouts = [];
  const context = {
    exports: {},
    URL,
    AbortSignal: {
      timeout(milliseconds) {
        timeouts.push(milliseconds);
        return timeout
          ? AbortSignal.abort(new DOMException("Timed out", "TimeoutError"))
          : new AbortController().signal;
      },
    },
    require(name) {
      if (name === "@/lib/feed-types") return shared.exports;
      if (name === "next/server")
        return { NextResponse: { json: Response.json.bind(Response) } };
      throw new Error(`Unexpected dependency: ${name}`);
    },
    async fetch(url, options) {
      calls.push({ url, options });
      if (options.signal.aborted) throw options.signal.reason;
      if (failure) throw failure;
      return invalidJson
        ? new Response("not JSON", { status })
        : Response.json(body, { status });
    },
  };
  runInNewContext(sources[source], context);
  const response = await context.exports.GET();
  assert.equal(calls.length, 1, "each request should use one upstream request");
  assert.equal(
    calls[0].options.next.revalidate,
    300,
    "upstream data should revalidate after five minutes",
  );
  assert.deepEqual(
    timeouts,
    [8_000],
    "upstream requests should have an eight-second deadline",
  );
  return {
    status: response.status,
    headers: response.headers,
    data: await response.json(),
    calls,
  };
}

function assertCached(result) {
  assert.equal(result.status, 200);
  assert.match(result.headers.get("cache-control"), /s-maxage=300/);
  assert.match(
    result.headers.get("cache-control"),
    /stale-while-revalidate=600/,
  );
}

function assertUnavailable(result, field) {
  assert.equal(result.status, 503);
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.deepEqual(result.data, { [field]: [], error: "unavailable" });
}

const publicEvent = {
  public: true,
  repo: { name: "Flysoft1337/example" },
  created_at: "2026-10-29T00:00:00Z",
};

test("GitHub retains commitless pushes and excludes private or malformed events", async () => {
  const result = await request("github", {
    body: [
      {
        ...publicEvent,
        public: false,
        type: "PushEvent",
        payload: { ref: "refs/heads/private" },
      },
      { ...publicEvent, type: "PushEvent", payload: { ref: "refs/heads/dev" } },
      {
        ...publicEvent,
        type: "PushEvent",
        payload: { commits: [{ message: "Fix layout\nDetails" }] },
      },
      { ...publicEvent, created_at: "invalid", type: "PushEvent", payload: {} },
      {
        ...publicEvent,
        repo: { name: "invalid/path/extra" },
        type: "PushEvent",
        payload: {},
      },
      {
        ...publicEvent,
        type: "PullRequestEvent",
        payload: {
          action: "opened",
          pull_request: { title: "Improve navigation" },
        },
      },
      {
        ...publicEvent,
        type: "CreateEvent",
        payload: { ref_type: "repository" },
      },
      {
        ...publicEvent,
        type: "CreateEvent",
        payload: { ref_type: "tag", ref: "v2" },
      },
      {
        ...publicEvent,
        type: "PushEvent",
        payload: { ref: "refs/heads/older-update" },
      },
    ],
  });
  assertCached(result);
  assert.equal(result.data.events.length, 5);
  assert.deepEqual(
    result.data.events.map((event) => event.message),
    ["推送到 dev", "Fix layout", "Improve navigation", "创建了仓库", "创建了标签 v2"],
  );
  assert.equal(
    result.data.events[0].url,
    "https://github.com/Flysoft1337/example",
  );
  assert.equal(shared.exports.readEvents(result.data).length, 5);
  assert.equal(
    new URL(result.calls[0].url).pathname,
    "/users/Flysoft1337/events/public",
  );
});

test("GitHub returns a cacheable empty state for no public events", async () => {
  const result = await request("github", { body: [] });
  assertCached(result);
  assert.deepEqual(result.data, { events: [] });
});

const song = {
  id: 123,
  name: "Example track",
  ar: [{ name: "Artist A" }, { name: "Artist B" }],
  al: { picUrl: "http://p1.music.126.net/cover.jpg" },
};

test("Music maps valid tracks, skips malformed rows, and caches the response", async () => {
  const result = await request("music", {
    body: {
      code: 200,
      weekData: [
        null,
        { song: { ...song, id: "invalid" } },
        { song },
        { song: { ...song, id: 456, ar: [], al: {} } },
      ],
    },
  });
  assertCached(result);
  assert.deepEqual(result.data.tracks, [
    {
      id: 123,
      name: "Example track",
      artist: "Artist A / Artist B",
      cover: "https://p1.music.126.net/cover.jpg",
    },
    { id: 456, name: "Example track", artist: "未知歌手", cover: "" },
  ]);
  assert.equal(shared.exports.readTracks(result.data).length, 2);
  const upstream = new URL(result.calls[0].url);
  assert.equal(upstream.hostname, "music.163.com");
  assert.equal(upstream.searchParams.get("type"), "1");
});

test("Music returns a cacheable empty state for no weekly records", async () => {
  const result = await request("music", { body: { code: 200, weekData: [] } });
  assertCached(result);
  assert.deepEqual(result.data, { tracks: [] });
});

test("Music returns the first five valid tracks when more records are available", async () => {
  const result = await request("music", {
    body: {
      code: 200,
      weekData: [
        null,
        { song: { ...song, id: -1 } },
        ...Array.from({ length: 7 }, (_, index) => ({
          song: { ...song, id: index + 1 },
        })),
      ],
    },
  });
  assertCached(result);
  assert.deepEqual(result.data.tracks.map((track) => track.id), [1, 2, 3, 4, 5]);
  assert.equal(shared.exports.readTracks(result.data).length, 5);
});

test("Music artwork accepts only supported image hosts and upgrades HTTP", async (t) => {
  const cases = [
    ["http://p1.music.126.net/cover.jpg", "https://p1.music.126.net/cover.jpg"],
    [
      "https://p2.music.126.net/cover.jpg",
      "https://p2.music.126.net/cover.jpg",
    ],
    ["https://unknown.example/cover.jpg", ""],
    ["https://p1.music.126.net.example/cover.jpg", ""],
    ["javascript:alert(1)", ""],
    ["invalid URL", ""],
  ];
  for (const [input, expected] of cases) {
    await t.test(input, async () => {
      const result = await request("music", {
        body: {
          code: 200,
          weekData: [{ song: { ...song, al: { picUrl: input } } }],
        },
      });
      assert.equal(result.data.tracks[0].cover, expected);
    });
  }
});

for (const [source, field, malformed] of [
  ["github", "events", { message: "Invalid schema" }],
  ["music", "tracks", { code: 200, weekData: "invalid" }],
]) {
  test(`${source}: upstream schema errors produce an uncached failure`, async () => {
    assertUnavailable(await request(source, { body: malformed }), field);
  });
  test(`${source}: upstream HTTP errors produce an uncached failure`, async () => {
    assertUnavailable(await request(source, { status: 429, body: {} }), field);
  });
  test(`${source}: network errors produce an uncached failure`, async () => {
    assertUnavailable(
      await request(source, { failure: new TypeError("Offline") }),
      field,
    );
  });
  test(`${source}: timeouts produce an uncached failure`, async () => {
    assertUnavailable(await request(source, { timeout: true }), field);
  });
  test(`${source}: malformed JSON produces an uncached failure`, async () => {
    assertUnavailable(await request(source, { invalidJson: true }), field);
  });
}

test("Music distinguishes upstream access denial from an empty listening history", async () => {
  assertUnavailable(await request("music", { body: { code: -460 } }), "tracks");
});
