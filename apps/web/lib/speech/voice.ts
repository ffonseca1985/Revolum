/** The part of `SpeechSynthesisVoice` the choice needs. */
export interface VoiceLike {
  readonly lang: string;
  readonly localService: boolean;
  readonly default: boolean;
}

/**
 * RF-10 CA2 and R2-I4: picks the voice for "Ouvir". Only voices with `localService === true`: a network voice sends
 * the text to a third party (RNF-10, I11). Portuguese only (Brazilian first); otherwise null, and "Ouvir" is
 * unavailable.
 */
export function pickLocalVoice<T extends VoiceLike>(voices: readonly T[]): T | null {
  const local = voices.filter((voice) => voice.localService === true);
  const lang = (voice: T) => voice.lang.toLowerCase().replace("_", "-");
  const rank = (voice: T) => (lang(voice) === "pt-br" ? 0 : lang(voice).startsWith("pt") ? 1 : 2) * 2 + (voice.default ? 0 : 1);
  const candidates = local.filter((voice) => lang(voice).startsWith("pt")).sort((a, b) => rank(a) - rank(b));
  return candidates[0] ?? null;
}

/** RF-10 CA2: what "Ouvir" says when the phone has no local voice and the Day has no recorded audio. */
export const NO_LOCAL_VOICE = "Este celular não tem voz instalada para leitura.";
