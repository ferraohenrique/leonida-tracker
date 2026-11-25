import { expect, it } from "vitest";
import { posterClip, posterImageBounds, posterScale, posterViewBounds } from "@/map/poster-viewport";

it("recorta apenas a área visível e mantém o retângulo da imagem no sistema original", () => {
  expect(posterImageBounds).toEqual([[-3840 / posterScale, 0], [-0, 2805 / posterScale]]);
  expect(posterViewBounds).toEqual([[-3747 / posterScale, 93 / posterScale], [-94 / posterScale, 2712 / posterScale]]);
  expect(posterClip).toMatch(/^inset\([\d.]+% [\d.]+% [\d.]+% [\d.]+%\)$/);
});
