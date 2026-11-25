import type { LatLngBoundsLiteral } from "leaflet";
import { posterDimensions } from "./calibration";

export const posterScale = 4;
const { width, height } = posterDimensions;
// First and last pixels of the colored area in the original poster.
const crop = { left: 93, top: 94, right: 2712, bottom: 3747 };

function pixelBounds(left: number, top: number, right: number, bottom: number): LatLngBoundsLiteral {
  return [[-bottom / posterScale, left / posterScale], [-top / posterScale, right / posterScale]];
}

export const posterImageBounds = pixelBounds(0, 0, width, height);
export const posterViewBounds = pixelBounds(crop.left, crop.top, crop.right, crop.bottom);

export const posterClip = `inset(${crop.top / height * 100}% ${(width - crop.right) / width * 100}% ${(height - crop.bottom) / height * 100}% ${crop.left / width * 100}%)`;
