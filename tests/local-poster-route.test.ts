import { readFile } from "node:fs/promises";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/mapa-local/[arquivo]/route";

vi.mock("node:fs/promises", () => ({ readFile: vi.fn() }));

const request = (arquivo: string) => GET(new Request("http://localhost"), { params: Promise.resolve({ arquivo }) });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

describe("arquivos cartográficos locais", () => {
  it("bloqueia ambos os arquivos fora do desenvolvimento, antes de consultar o disco", async () => {
    vi.stubEnv("NODE_ENV", "production");
    expect((await request("poster")).status).toBe(404);
    expect((await request("calibracao")).status).toBe(404);
    expect(readFile).not.toHaveBeenCalled();
  });

  it("serve somente o arquivo conhecido com o tipo correto e sem armazenamento em cache", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.mocked(readFile).mockResolvedValue(Buffer.from("local"));
    expect((await request("../Leonida_Map_Poster.jpg")).status).toBe(404);
    expect(readFile).not.toHaveBeenCalled();
    const response = await request("poster");
    expect(readFile).toHaveBeenCalledWith(expect.stringMatching(/[/\\]Leonida_Map_Poster\.jpg$/));
    expect(response.headers.get("Content-Type")).toBe("image/jpeg");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(await response.text()).toBe("local");
  });

  it("informa ausência de arquivo sem revelar detalhes do sistema", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.mocked(readFile).mockRejectedValue(Object.assign(new Error("private path"), { code: "ENOENT" }));
    const response = await request("calibracao");
    expect(response.status).toBe(404);
    expect(await response.text()).toBe("");
  });
});
