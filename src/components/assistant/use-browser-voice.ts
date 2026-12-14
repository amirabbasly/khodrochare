"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type RecognitionAlternative = { transcript: string };
type RecognitionResult = ArrayLike<RecognitionAlternative> & { isFinal: boolean };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type RecognitionErrorEvent = { error: string };
type BrowserRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type BrowserRecognitionConstructor = new () => BrowserRecognition;

declare global {
  interface Window {
    SpeechRecognition?: BrowserRecognitionConstructor;
    webkitSpeechRecognition?: BrowserRecognitionConstructor;
  }
}

export function useBrowserVoice(onTranscript: (transcript: string) => void) {
  const recognitionRef = useRef<BrowserRecognition | null>(null);
  const transcriptHandlerRef = useRef(onTranscript);
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    transcriptHandlerRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    setSupported(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    return () => {
      recognitionRef.current?.abort();
      recognitionRef.current = null;
    };
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (listening) {
      stopListening();
      return;
    }

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setSupported(false);
      setError("تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود. لطفاً متن را تایپ کنید.");
      return;
    }

    setError("");
    const recognition = new Recognition();
    recognition.lang = "fa-IR";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = Array.from({ length: event.results.length }, (_, index) => {
        const result = event.results[index];
        return result?.isFinal ? result[0]?.transcript ?? "" : "";
      }).join(" ").trim();
      if (transcript) transcriptHandlerRef.current(transcript);
    };
    recognition.onerror = (event) => {
      const messages: Record<string, string> = {
        "not-allowed": "اجازهٔ میکروفون داده نشد. دسترسی میکروفون را در تنظیمات مرورگر فعال کنید.",
        "service-not-allowed": "سرویس تشخیص گفتار در مرورگر مجاز نیست.",
        "no-speech": "صدایی دریافت نشد؛ دوباره تلاش کنید.",
        "audio-capture": "میکروفونی پیدا نشد یا میکروفون در دسترس نیست.",
        network: "ارتباط سرویس تشخیص گفتار برقرار نشد؛ اتصال اینترنت را بررسی کنید.",
      };
      setError(messages[event.error] ?? "تشخیص گفتار با خطا روبه‌رو شد؛ دوباره تلاش کنید.");
      setListening(false);
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      setListening(false);
      setError("شروع میکروفون ممکن نشد. دسترسی مرورگر را بررسی و دوباره تلاش کنید.");
    }
  }, [listening, stopListening]);

  return { supported, listening, error, setError, toggleListening, stopListening };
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
