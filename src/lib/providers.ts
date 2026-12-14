/* eslint-disable @typescript-eslint/no-explicit-any */
// Groq only. Models get retired often, so if the chosen model is rejected we ask
// Groq which models are live and switch to the best available one.

const BASE = "https://api.groq.com/openai/v1";
const PREFERRED = ["openai/gpt-oss-120b", "qwen/qwen3.8-27b", "openai/gpt-oss-20b"];
const NOT_CHAT = /whisper|tts|orpheus|guard|safeguard|compound|embed|prompt/i;
let cached: string | undefined;

async function discoverModel(key: string): Promise<string> {
  const r = await fetch(`${BASE}/models`, {
    headers: { Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`groq models ${r.status}`);
  const ids: string[] = ((await r.json()).data ?? [])
    .map((m: any) => m.id as string)
    .filter((id: string) => !NOT_CHAT.test(id));
  const pick = PREFERRED.find((p) => ids.includes(p)) ?? ids[0];
  if (!pick) throw new Error("no usable Groq chat model found");
  return pick;
}

function chat(key: string, model: string, system: string, user: string) {
  return fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      temperature: 0.9,
      response_format: { type: "json_object" },
      ...(model.includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
    signal: AbortSignal.timeout(25000),
  });
}

export async function callLLM(system: string, user: string) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY missing");

  let model = process.env.GROQ_MODEL || cached || PREFERRED[0];
  let r = await chat(key, model, system, user);

  if (r.status === 400 || r.status === 404) {
    const found = await discoverModel(key);
    if (found !== model) {
      console.warn(`model ${model} rejected, switching to ${found}`);
      model = found;
      r = await chat(key, model, system, user);
    }
  }
  if (!r.ok) throw new Error(`groq ${r.status}: ${(await r.text()).slice(0, 200)}`);

  cached = model;
  const d = await r.json();
  const text = String(d.choices?.[0]?.message?.content ?? "").replace(/^```(?:json)?|```$/g, "").trim();
  return JSON.parse(text);
}
