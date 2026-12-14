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

  useEffect(() => {
    setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback((text: string) => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setSupported(false);
      return false;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fa-IR";
    utterance.rate = 0.95;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    return true;
  }, []);

  return { supported, speaking, speak, stopSpeaking };
}
