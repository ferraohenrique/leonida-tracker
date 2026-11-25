import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

const files = new Map([
  ["poster", { name: "Leonida_Map_Poster.jpg", type: "image/jpeg" }],
  ["calibracao", { name: "Leonida_Map_Calibration.json", type: "application/json" }],
]);

export async function GET(_request: Request, { params }: { params: Promise<{ arquivo: string }> }) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });

  const file = files.get((await params).arquivo);
  if (!file) return new Response(null, { status: 404 });

  try {
    const bytes = await readFile(join(process.cwd(), file.name));
    return new Response(new Uint8Array(bytes), {
      headers: { "Content-Type": file.type, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) {
    const missing = (error as NodeJS.ErrnoException).code === "ENOENT";
    return new Response(null, { status: missing ? 404 : 500, headers: { "Cache-Control": "no-store" } });
  }
}
