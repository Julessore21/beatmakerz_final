import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FormatPicker } from "@/components/shop/FormatPicker";
import { preferredFirst } from "@/lib/useFormat";

describe("le format choisi par le client", () => {
  it("passe en premier dans le compte, sans retirer l’autre", () => {
    expect(preferredFirst(["mp3", "wav"], "wav")).toEqual(["wav", "mp3"]);
    expect(preferredFirst(["mp3", "wav"], "mp3")).toEqual(["mp3", "wav"]);
    expect(preferredFirst(["mp3"], "wav")).toEqual(["mp3"]);
  });

  it("se choisit sur une fiche et se retrouve sur la suivante, même sans stockage du navigateur", () => {
    const first = render(<FormatPicker />);
    const wav = screen.getByRole("radio", { name: /WAV/ });
    expect((screen.getByRole("radio", { name: /MP3/ }) as HTMLInputElement).checked).toBe(true);
    fireEvent.click(wav);
    expect((wav as HTMLInputElement).checked).toBe(true);
    first.unmount();
    render(<FormatPicker />);
    expect((screen.getByRole("radio", { name: /WAV/ }) as HTMLInputElement).checked).toBe(true);
  });
});
