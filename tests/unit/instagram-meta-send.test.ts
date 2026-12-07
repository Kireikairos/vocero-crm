import { afterEach, expect, it, vi } from "vitest";
import { sendInstagramText } from "@/server/instagram/send";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it.each([
  ["unified", "https://graph.facebook.com/v27.0"],
  ["", "https://graph.instagram.com/v25.0"],
])("envía por el host del modo %s sin seguir redirecciones", async (modo, base) => {
  vi.stubEnv("IG_META_LOGIN", modo);
  vi.stubEnv("IG_GRAPH_BASE_URL", "");
  vi.stubEnv("IG_GRAPH_API_VERSION", "");
  vi.stubEnv("META_GRAPH_API_VERSION", "v25.0");
  const enviar = vi.fn(async () => Response.json({ message_id: "mid.prueba" }));
  vi.stubGlobal("fetch", enviar);
  const result = await sendInstagramText({
    credentials: {
      organizationId: "org_prueba", id: "ig_prueba", source: "meta",
      igUserId: "17841400000000001", token: "token-sintetico", status: "connected",
      webhookSecret: null, accountRef: null, username: null,
    },
    recipient: "25000000001", threadRef: null, text: "Hola",
  });
  expect(result.platformMessageId).toBe("mid.prueba");
  expect(enviar).toHaveBeenCalledTimes(1);
  expect(enviar).toHaveBeenCalledWith(`${base}/17841400000000001/messages`, expect.objectContaining({
    method: "POST", redirect: "error",
    headers: { Authorization: "Bearer token-sintetico", "Content-Type": "application/json" },
    body: JSON.stringify({ recipient: { id: "25000000001" }, message: { text: "Hola" } }),
  }));
});
