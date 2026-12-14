import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const GAPGPT_API_KEY = process.env.GAPGPT_API_KEY;
const GAPGPT_TTS_MODEL = process.env.GAPGPT_TTS_MODEL || "tts-1";
const GAPGPT_TTS_VOICE = process.env.GAPGPT_TTS_VOICE || "alloy";
const TTS_URL = "https://api.gapgpt.app/v1/audio/speech";
const MAX_TEXT_LENGTH = 5_000;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const requestLog = new Map<string, number[]>();

function clientIp(request: Request) {
  return request.headers.get("cf-connecting-ip") ?? request.headers.get("x-real-ip") ?? "unknown";
}

function rateLimit(request: Request) {
  const now = Date.now();
  const ip = clientIp(request);
  const recent = (requestLog.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return false;
  }
  recent.push(now);
  requestLog.set(ip, recent);
  if (requestLog.size > 5_000) {
    for (const [key, times] of requestLog) {
      if (!times.some((time) => now - time < RATE_LIMIT_WINDOW_MS)) requestLog.delete(key);
    }
  }
  return true;
}

export async function POST(request: Request) {
  if (!GAPGPT_API_KEY) {
    return NextResponse.json({ error: "تنظیم کلید سرویس گفتار در سرور کامل نیست." }, { status: 503 });
  }
  if (!rateLimit(request)) {
    return NextResponse.json(
      { error: "درخواست‌های پخش صدا بیش از حد مجاز است؛ چند دقیقه دیگر دوباره تلاش کنید." },
      { status: 429, headers: { "Retry-After": "300" } },
    );
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "نوع درخواست معتبر نیست." }, { status: 415 });
  }

  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > 12_000) {
      return NextResponse.json({ error: "متن برای پخش صوتی بیش از حد طولانی است." }, { status: 413 });
    }
    let body: { text?: unknown };
    try {
      body = JSON.parse(rawBody) as { text?: unknown };
    } catch {
      return NextResponse.json({ error: "درخواست صوتی معتبر نیست." }, { status: 400 });
    }
    if (typeof body.text !== "string" || !body.text.trim() || body.text.length > MAX_TEXT_LENGTH) {
      return NextResponse.json({ error: "متن پاسخ خالی است یا از حد مجاز طولانی‌تر است." }, { status: 400 });
    }

    const upstream = await fetch(TTS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GAPGPT_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GAPGPT_TTS_MODEL,
        voice: GAPGPT_TTS_VOICE,
        input: body.text.trim(),
        response_format: "mp3",
      }),
      signal: AbortSignal.timeout(45_000),
    });

    if (!upstream.ok) {
      console.error("GapGPT TTS request failed:", upstream.status);
      return NextResponse.json(
        { error: "سرویس صدای فارسی پاسخ نداد؛ مدل گفتار و اعتبار API سرور را بررسی کنید." },
        { status: 502 },
      );
    }
    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.includes("audio/")) {
      console.error("GapGPT TTS returned a non-audio response:", contentType);
      return NextResponse.json({ error: "خروجی سرویس گفتار فایل صوتی معتبر نبود." }, { status: 502 });
    }
    const audio = await upstream.arrayBuffer();
    if (!audio.byteLength || audio.byteLength > 12_000_000) {
      return NextResponse.json({ error: "اندازهٔ فایل صوتی معتبر نیست." }, { status: 502 });
    }
    return new Response(audio, {
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(audio.byteLength),
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "ساخت صدای پاسخ بیش از زمان مجاز طول کشید؛ دوباره تلاش کنید."
      : "ارتباط با سرویس صدای فارسی برقرار نشد.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
