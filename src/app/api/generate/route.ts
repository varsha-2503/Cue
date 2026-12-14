/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { generate } from "../../../lib/pipeline";

export const maxDuration = 30;

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const topic = typeof body?.topic === "string" ? body.topic.trim() : "";
  const kind = body?.kind === "film" ? "film" : "song";
  const vibe = typeof body?.vibe === "string" && body.vibe.length <= 40 ? body.vibe : "Cinematic";

  if (topic.length < 3 || topic.length > 300)
    return NextResponse.json({ error: "Describe your topic in 3 to 300 characters." }, { status: 400 });

  return NextResponse.json(await generate({ topic, kind, vibe }));
}
