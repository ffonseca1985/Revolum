import { describe, expect, it } from "vitest";
import { pickLocalVoice } from "./voice";

const voice = (lang: string, localService: boolean, isDefault = false) => ({ lang, localService, default: isDefault, name: `${lang}-${localService}` });

describe("voice choice (RF-10 CA2)", () => {
  it("never uses a voice with localService false", () => {
    expect(pickLocalVoice([voice("pt-BR", false, true), voice("pt-PT", false)])).toBeNull();
  });

  it("takes a local Brazilian voice first, then any local Portuguese voice", () => {
    const br = voice("pt-BR", true);
    const pt = voice("pt-PT", true, true);
    expect(pickLocalVoice([voice("pt-BR", false, true), pt, br])).toBe(br);
    expect(pickLocalVoice([voice("en-US", true, true), pt])).toBe(pt);
  });

  it("without a local Portuguese voice, there is none: Ouvir is unavailable", () => {
    expect(pickLocalVoice([voice("en-US", true, true)])).toBeNull();
    expect(pickLocalVoice([])).toBeNull();
  });
});
