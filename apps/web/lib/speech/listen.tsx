"use client";

import { ListenButton, type ListenState } from "@evolum/ui/listen-button";
import { useEffect, useState } from "react";
import { NO_LOCAL_VOICE, pickLocalVoice } from "./voice";

function localVoice(): SpeechSynthesisVoice | null {
  if (typeof speechSynthesis === "undefined") return null;
  return pickLocalVoice(speechSynthesis.getVoices());
}

/**
 * "Ouvir" (RF-10 CA2) with the phone's own voice only. Audio starts only after a tap (RF-25 CA4). No recorded
 * audio exists in the slice yet; when it does, it comes first (§8.6 item 6). Callers key it by text: a new text
 * mounts a new button, and unmounting stops the reading.
 */
export function Listen({ text }: { text: string }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return;
    const update = () => setVoice(localVoice());
    update();
    speechSynthesis.addEventListener("voiceschanged", update);
    return () => {
      speechSynthesis.removeEventListener("voiceschanged", update);
      speechSynthesis.cancel();
    };
  }, []);

  const state: ListenState = voice ? (playing ? "playing" : "idle") : "unavailable";
  return (
    <ListenButton
      state={state}
      unavailableText={NO_LOCAL_VOICE}
      onListen={() => {
        if (!voice || voice.localService !== true) return;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = voice;
        utterance.lang = voice.lang;
        utterance.onend = () => setPlaying(false);
        utterance.onerror = () => setPlaying(false);
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
        setPlaying(true);
      }}
      onStop={() => {
        speechSynthesis.cancel();
        setPlaying(false);
      }}
    />
  );
}
