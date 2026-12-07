/** El administrador elige un solo modo de Meta para la instancia. */
export function instagramMetaUnificado(): boolean {
  return process.env.IG_META_LOGIN === "unified";
}

export function baseInstagramGraph(): string {
  const unificado = instagramMetaUnificado();
  const host = process.env.IG_GRAPH_BASE_URL ||
    (unificado ? "https://graph.facebook.com" : "https://graph.instagram.com");
  const version = process.env.IG_GRAPH_API_VERSION ||
    (unificado ? "v27.0" : process.env.META_GRAPH_API_VERSION || "v25.0");
  return `${host.replace(/\/$/, "")}/${version}`;
}
