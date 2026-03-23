// functions/leaderboard.js — Cloudflare Pages Function
// Usa fetch() nativo (no require('https') — non disponibile nei CF Workers)

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

async function githubRequest(method, urlPath, body, token) {
  const opts = {
    method,
    headers: {
      "Authorization": `token ${token}`,
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "UnAltraVita",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  };
  const res = await fetch(`https://api.github.com${urlPath}`, opts);
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function getFile(token, repo, filePath) {
  const res = await githubRequest("GET", `/repos/${repo}/contents/${filePath}`, null, token);
  if (res.status === 404) return { entries: [], sha: null };
  if (res.status !== 200) throw new Error(`GitHub GET failed: ${res.status} ${JSON.stringify(res.data).slice(0, 200)}`);
  // atob + gestione UTF-8
  const raw = res.data.content.replace(/\n/g, "");
  const decoded = decodeURIComponent(
    atob(raw).split("").map(c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("")
  );
  return { entries: JSON.parse(decoded), sha: res.data.sha };
}

async function putFile(token, repo, filePath, entries, sha) {
  const json = JSON.stringify(entries, null, 2);
  // Encode UTF-8 → base64
  const encoded = btoa(
    encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    )
  );
  const body = {
    message: "Update leaderboard",
    content: encoded,
    ...(sha ? { sha } : {}),
  };
  const res = await githubRequest("PUT", `/repos/${repo}/contents/${filePath}`, body, token);
  if (res.status !== 200 && res.status !== 201) {
    throw new Error(`GitHub PUT failed: ${res.status} ${JSON.stringify(res.data).slice(0, 300)}`);
  }
  return true;
}

export async function onRequestOptions() {
  return new Response("", { status: 200, headers: HEADERS });
}

export async function onRequestGet(context) {
  const { env } = context;
  const token = env.GITHUB_TOKEN;
  const repo = env.GITHUB_REPO;
  const filePath = env.GITHUB_LEADERBOARD_PATH || "leaderboard.json";

  try {
    const { entries } = await getFile(token, repo, filePath);
    entries.sort((a, b) => b.score - a.score);
    // Non esporre il playerId al client
    const safe = entries.slice(0, 100).map(({ playerId, ...rest }) => rest);
    return new Response(JSON.stringify(safe), { status: 200, headers: HEADERS });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: HEADERS });
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const token = env.GITHUB_TOKEN;
  const repo = env.GITHUB_REPO;
  const filePath = env.GITHUB_LEADERBOARD_PATH || "leaderboard.json";

  let data;
  try {
    data = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers: HEADERS });
  }

  if (!data.nickname || typeof data.score !== "number") {
    return new Response(JSON.stringify({ error: "nickname and score required" }), {
      status: 400,
      headers: HEADERS,
    });
  }

  const playerId = data.playerId
    ? String(data.playerId).slice(0, 50).replace(/[^a-z0-9]/gi, "")
    : null;
  if (!playerId || playerId.length < 5) {
    return new Response(JSON.stringify({ error: "playerId required" }), {
      status: 400,
      headers: HEADERS,
    });
  }

  const entry = {
    playerId,
    nickname: String(data.nickname).slice(0, 20).replace(/[<>"'&]/g, ""),
    score: Math.round(Math.min(100, Math.max(0, data.score))),
    day: Math.round(Math.min(99999, Math.max(1, data.day || 1))),
    level: Math.round(Math.min(999, Math.max(1, data.level || 1))),
    money: Math.round(Math.min(999999999999, Math.max(0, data.money || 0))),
    followers: Math.round(Math.min(999999999, Math.max(0, data.followers || 0))),
    missions: Math.round(Math.min(1000, Math.max(0, data.missions || 0))),
    date: new Date().toISOString().split("T")[0],
  };

  try {
    const { entries, sha } = await getFile(token, repo, filePath);

    // Deduplicazione per playerId — un giocatore ha sempre UNA sola entry
    const idx = entries.findIndex((e) => e.playerId === entry.playerId);
    if (idx >= 0) {
      if (entries[idx].score < entry.score) {
        entries[idx] = entry;
      } else {
        entries[idx].nickname = entry.nickname;
        entries[idx].date = entry.date;
      }
    } else {
      entries.push(entry);
    }

    entries.sort((a, b) => b.score - a.score);
    const trimmed = entries.slice(0, 100);
    await putFile(token, repo, filePath, trimmed, sha);

    const rank = trimmed.findIndex((e) => e.playerId === entry.playerId) + 1;
    return new Response(JSON.stringify({ success: true, rank }), {
      status: 200,
      headers: HEADERS,
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: HEADERS });
  }
}
