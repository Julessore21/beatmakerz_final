import { describe, expect, it } from "vitest";
import { rangeOf, soundStart } from "@/lib/extrait";

/** Une image MP3 de 128 kbit/s à 44,1 kHz : 417 octets. */
const frame = (mark = "") => {
  const f = new Uint8Array(417);
  f.set([0xff, 0xfb, 0x90, 0x64]);
  f.set([...mark].map((c) => c.charCodeAt(0)), 36);
  return f;
};
const join = (...parts: Uint8Array[]) => new Uint8Array(parts.flatMap((p) => [...p]));
const bytes = (s: string) => new Uint8Array([...s].map((c) => c.charCodeAt(0)));
const sound = [frame(), frame(), frame(), frame(), frame(), frame()];

describe("l’extrait d’une prod", () => {
  it("saute le bout d’étiquette et l’image qui annonce la durée entière", () => {
    const tag = bytes("TSSE\0\0\0\x0f\0\0\x03Lavf60.16.100\0");
    expect(soundStart(join(...sound))).toBe(0);
    expect(soundStart(join(tag, ...sound))).toBe(tag.length);
    expect(soundStart(join(tag, frame("Info"), ...sound))).toBe(tag.length + 417);
    expect(soundStart(join(frame("Xing"), ...sound))).toBe(417);
  });

  it("ne coupe rien quand il ne trouve pas de son", () => {
    expect(soundStart(bytes("pas un mp3"))).toBe(0);
    expect(soundStart(join(new Uint8Array([0xff, 0xfb, 0x90, 0x64]), new Uint8Array(600)))).toBe(0);
  });

  it("lit le passage demandé", () => {
    expect(rangeOf(null, 100)).toEqual({ from: 0, to: 99 });
    expect(rangeOf("bytes=0-", 100)).toEqual({ from: 0, to: 99 });
    expect(rangeOf("bytes=0-1", 100)).toEqual({ from: 0, to: 1 });
    expect(rangeOf("bytes=90-500", 100)).toEqual({ from: 90, to: 99 });
    expect(rangeOf("bytes=-10", 100)).toEqual({ from: 90, to: 99 });
    expect(rangeOf("bytes=100-", 100)).toBeNull();
  });
});
