"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useBrowserVoice(onTranscript: (transcript: string) => void) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const stopTimerRef = useRef<number | null>(null);
  const transcriptHandlerRef = useRef(onTranscript);
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    transcriptHandlerRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    setSupported("MediaRecorder" in window && Boolean(navigator.mediaDevices?.getUserMedia));
    return () => {
      abortRef.current?.abort();
      if (stopTimerRef.current !== null) window.clearTimeout(stopTimerRef.current);
      if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const stopListening = useCallback(() => {
    if (stopTimerRef.current !== null) { window.clearTimeout(stopTimerRef.current); stopTimerRef.current = null; }
    if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
  }, []);

  const toggleListening = useCallback(() => {
    if (listening) {
      stopListening();
      return;
    }
    if (!("MediaRecorder" in window) || !navigator.mediaDevices?.getUserMedia) {
      setSupported(false);
      setError("ضبط صدا در این مرورگر پشتیبانی نمی‌شود. لطفاً متن را تایپ کنید.");
      return;
    }

    setError("");
    void navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      streamRef.current = stream;
      chunksRef.current = [];
      const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
      const mimeType = candidates.find((candidate) => MediaRecorder.isTypeSupported(candidate));
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onerror = () => {
        setError("ضبط صدا ناموفق بود؛ دوباره تلاش کنید.");
        setListening(false);
        setProcessing(false);
        stream.getTracks().forEach((track) => track.stop());
      };
      recorder.onstop = () => {
        if (stopTimerRef.current !== null) { window.clearTimeout(stopTimerRef.current); stopTimerRef.current = null; }
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        setListening(false);
        if (!blob.size) {
          setError("صدایی ضبط نشد؛ دوباره تلاش کنید.");
          return;
        }
        if (blob.size > 10_000_000) {
          setError("فایل صوتی بزرگ است؛ کوتاه‌تر صحبت کنید و دوباره تلاش کنید.");
          return;
        }
        void transcribe(blob);
      };
      recorder.start();
      setListening(true);
      stopTimerRef.current = window.setTimeout(() => {
        if (recorder.state !== "inactive") recorder.stop();
      }, 60_000);
    }).catch((caught: unknown) => {
      setListening(false);
      const denied = caught instanceof DOMException && (caught.name === "NotAllowedError" || caught.name === "SecurityError");
      setError(denied ? "اجازهٔ میکروفون داده نشد. دسترسی میکروفون را در مرورگر فعال کنید." : "میکروفون در دسترس نیست؛ اتصال و اجازهٔ دسترسی آن را بررسی کنید.");
    });

    async function transcribe(blob: Blob) {
      setProcessing(true);
      setError("");
      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const extension = blob.type.includes("mp4") ? "m4a" : "webm";
        const form = new FormData();
        form.append("audio", blob, `voice-question.${extension}`);
        const response = await fetch("/api/transcribe", { method: "POST", body: form, signal: controller.signal });
        const payload = await response.json() as { text?: string; error?: string };
        if (!response.ok || !payload.text?.trim()) throw new Error(payload.error || "متن گفتار از سرویس دریافت نشد.");
        transcriptHandlerRef.current(payload.text.trim());
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        setError(caught instanceof Error ? caught.message : "تبدیل گفتار به متن ناموفق بود.");
      } finally {
        abortRef.current = null;
        setProcessing(false);
      }
    }
  }, [listening, stopListening]);

  return { supported, listening, processing, error, setError, toggleListening, stopListening };
}

export function useBrowserSpeechOutput() {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const contextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setSupported("AudioContext" in window || "webkitAudioContext" in window);
    return () => {
      requestRef.current?.abort();
      sourceRef.current?.stop();
      void contextRef.current?.close();
    };
  }, []);

  const prepare = useCallback(async () => {
    const Context = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Context) {
      setSupported(false);
      setError("پخش صدای این مرورگر پشتیبانی نمی‌شود.");
      return false;
    }
    contextRef.current ??= new Context();
    if (contextRef.current.state === "suspended") await contextRef.current.resume();
    return true;
  }, []);

  const stopSpeaking = useCallback(() => {
    requestRef.current?.abort();
    requestRef.current = null;
    try { sourceRef.current?.stop(); } catch { /* The audio may already have ended. */ }
    sourceRef.current = null;
    setLoading(false);
    setSpeaking(false);
  }, []);

  const speak = useCallback((text: string) => {
    const run = async () => {
      stopSpeaking();
      setError("");
      setLoading(true);
      try {
        if (!(await prepare())) return;
        const controller = new AbortController();
        requestRef.current = controller;
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
          signal: controller.signal,
        });
        if (!response.ok) {
          const payload = await response.json().catch(() => ({})) as { error?: string };
          throw new Error(payload.error || "تبدیل پاسخ به صدای فارسی انجام نشد.");
        }
        const audioBuffer = await response.arrayBuffer();
        const audioContext = contextRef.current;
        if (!audioContext || controller.signal.aborted) return;
        const decoded = await audioContext.decodeAudioData(audioBuffer);
        if (controller.signal.aborted) return;
        const source = audioContext.createBufferSource();
        source.buffer = decoded;
        source.connect(audioContext.destination);
        source.onended = () => {
          if (sourceRef.current === source) {
            sourceRef.current = null;
            setSpeaking(false);
          }
        };
        sourceRef.current = source;
        source.start();
        setSpeaking(true);
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        setError(caught instanceof Error ? caught.message : "پخش صدای فارسی انجام نشد.");
      } finally {
        setLoading(false);
        requestRef.current = null;
      }
    };
    void run();
    return true;
  }, [prepare, stopSpeaking]);

  return { supported, speaking, loading, error, speak, stopSpeaking, prepare };
}
