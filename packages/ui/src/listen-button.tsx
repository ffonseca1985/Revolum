export type ListenState = "idle" | "playing" | "unavailable";

export interface ListenButtonProps {
  state: ListenState;
  onListen?: () => void;
  onStop?: () => void;
  /** Shown instead of the button when there is no local voice and no recorded audio (RF-10 CA2). */
  unavailableText?: string;
}

/** "Ouvir" button. Audio never starts by itself: it plays only after this tap (RF-25 CA4). */
export function ListenButton({ state, onListen, onStop, unavailableText = "Áudio indisponível neste celular." }: ListenButtonProps) {
  if (state === "unavailable") {
    return <p className="text-base text-muted">{unavailableText}</p>;
  }
  const playing = state === "playing";
  return (
    <button
      type="button"
      onClick={playing ? onStop : onListen}
      className="inline-flex min-h-touch items-center gap-2 rounded-xl border-2 border-primary bg-surface px-4 py-2 text-lg font-semibold text-primary hover:bg-primary-soft"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="currentColor">
        {playing ? (
          <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
        ) : (
          <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
        )}
      </svg>
      {playing ? "Parar" : "Ouvir"}
    </button>
  );
}
