import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const GAPGPT_API_KEY = process.env.GAPGPT_API_KEY;
const GAPGPT_TRANSCRIPTION_URL = "https://api.gapgpt.app/v1/audio/transcriptions";
const GAPGPT_TRANSCRIPTION_MODEL = process.env.GAPGPT_TRANSCRIPTION_MODEL || "gapgpt/whisper-1";
const MAX_AUDIO_BYTES = 10_000_000;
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
    return NextResponse.json({ error: "کلید API دستیار روی سرور تنظیم نشده است." }, { status: 503 });
  }
  if (!rateLimit(request)) {
    return NextResponse.json(
      { error: "تعداد درخواست‌های تبدیل گفتار زیاد است؛ چند دقیقه دیگر دوباره تلاش کنید." },
      { status: 429, headers: { "Retry-After": "300" } },
    );
  }
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_AUDIO_BYTES + 100_000) {
    return NextResponse.json({ error: "حجم فایل صوتی از حد مجاز بیشتر است." }, { status: 413 });
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("multipart/form-data")) {
    return NextResponse.json({ error: "درخواست باید فایل صوتی چندبخشی ارسال کند." }, { status: 415 });
  }

  try {
    const form = await request.formData();
    const audio = form.get("audio");
    if (!(audio instanceof File)) {
      return NextResponse.json({ error: "فایل صوتی در درخواست پیدا نشد." }, { status: 400 });
    }
    if (!audio.size || audio.size > MAX_AUDIO_BYTES) {
      return NextResponse.json({ error: "حجم فایل صوتی خالی است یا از ۱۰ مگابایت بیشتر است." }, { status: 413 });
    }
    const allowedTypes = ["audio/webm", "audio/mp4", "audio/m4a", "audio/wav", "audio/mpeg", "audio/ogg"];
    const mimeType = audio.type.toLowerCase().split(";")[0];
    if (!allowedTypes.includes(mimeType)) {
      return NextResponse.json({ error: "قالب فایل صوتی پشتیبانی نمی‌شود." }, { status: 415 });
    }

    const upstreamForm = new FormData();
    upstreamForm.append("file", audio, audio.name || (mimeType.includes("mp4") ? "voice.m4a" : "voice.webm"));
    upstreamForm.append("model", GAPGPT_TRANSCRIPTION_MODEL);
    upstreamForm.append("language", "fa");
    upstreamForm.append("response_format", "json");

    const upstream = await fetch(GAPGPT_TRANSCRIPTION_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${GAPGPT_API_KEY}` },
      body: upstreamForm,
      signal: AbortSignal.timeout(50_000),
    });
    if (!upstream.ok) {
      console.error("GapGPT transcription request failed:", upstream.status);
      return NextResponse.json({ error: "سرویس تبدیل گفتار به متن پاسخ نداد؛ دوباره تلاش کنید." }, { status: 502 });
    }

    const result = await upstream.json() as { text?: unknown };
    if (typeof result.text !== "string" || !result.text.trim() || result.text.length > 20_000) {
      return NextResponse.json({ error: "متن گفتار از سرویس دریافت نشد؛ واضح‌تر و کوتاه‌تر صحبت کنید." }, { status: 502 });
    }
    return NextResponse.json({ text: result.text.trim() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "تبدیل گفتار بیش از حد طول کشید؛ فایل کوتاه‌تری ضبط کنید."
      : "ارتباط با سرویس تبدیل گفتار برقرار نشد.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
