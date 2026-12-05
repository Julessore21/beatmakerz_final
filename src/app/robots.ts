import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Ce qui reste privé : compte, panier, paiement, administration et routes internes. */
const PRIVATE = ["/api/", "/admin", "/web/account", "/web/panier", "/web/profil", "/web/checkout"];

/**
 * Les robots des moteurs de réponse, nommés un par un : un robot qui a son propre groupe ignore le groupe « * »,
 * on leur donne donc les mêmes règles. Recherche (citer le site) comme entraînement : tout est ouvert par défaut.
 */
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
