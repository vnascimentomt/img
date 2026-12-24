import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://mesoftware.com.br";
  const routes = ["", "/solucoes", "/atendimento", "/automacao", "/inteligencia", "/sobre", "/contato", "/privacidade", "/termos"];
  return routes.map((route) => ({ url: `${base}${route}`, changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
}
