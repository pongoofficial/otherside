// functions/chat.js — Cloudflare Pages Function

export async function onRequestOptions() {
  return new Response("", {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };

  const apiKey = env.OPENAI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "Missing OPENAI_API_KEY" }), {
      status: 500,
      headers,
    });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers,
    });
  }

  const messages = payload.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response(JSON.stringify({ error: "Body must include messages[]" }), {
      status: 400,
      headers,
    });
  }

  const model = (env.OPENAI_MODEL || "gpt-4o-mini").trim();

  const resp = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages, temperature: 0.8 }),
  });

  const data = await resp.json().catch(() => ({}));

  if (!resp.ok) {
    const msg = data?.error?.message || `OpenAI error (HTTP ${resp.status})`;
    return new Response(JSON.stringify({ error: msg }), {
      status: resp.status,
      headers,
    });
  }

  const reply = data?.choices?.[0]?.message?.content;
  return new Response(
    JSON.stringify({ reply: reply ? String(reply).trim() : "Nessuna risposta" }),
    { status: 200, headers }
  );
}
