/**
 * Pages retirées de la V1 (abonnements, marketplace, cartes cadeau, fidélité, tarification,
 * notre histoire, espace vendeur) : leur code est dans l'historique Git, leurs anciennes
 * adresses mènent au catalogue.
 */
const HIDDEN_IN_V1 = [
  "/web/abonnements",
  "/web/marketplace",
  "/web/cartes-cadeau",
  "/web/programmefidelite",
  "/web/tarification",
  "/web/notrehistoire", // texte provisoire à remplacer avant publication
  "/web/vendeur",
  "/web/vendeur/:path*",
];

/**
 * Une seule adresse pour le site : en production, toute autre adresse (beatmakerz.fr sans www, les
 * adresses *.vercel.app des projets Vercel) mène à www.beatmakerz.fr, sinon Google voit le même site
 * en double. Les versions d'essai (VERCEL_ENV=preview) restent lisibles à leur adresse.
 */
const SITE_HOST = "www.beatmakerz.fr";
const ONE_HOST = process.env.VERCEL_ENV === "production"
  ? [{ source: "/:path*", missing: [{ type: "host", value: SITE_HOST.replace(/\./g, "\\.") }], destination: `https://${SITE_HOST}/:path*`, permanent: true }]
  : [];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["react-icons", "framer-motion"],
  },
  // Évite que Next prenne un lockfile d'un dossier parent pour la racine du projet
  outputFileTracingRoot: __dirname,
  // Pas d'optimisation d'images côté serveur (Cloudflare) : les pochettes
  // viennent de l'API, déjà à la bonne taille.
  images: { unoptimized: true },
  async headers() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const csp = [
      "default-src 'self';",
      "base-uri 'self';",
      "frame-ancestors 'self';",
      "img-src 'self' data: https:;",
      `media-src 'self' data: ${apiUrl} https:;`,
      "font-src 'self' data: https:;",
      "style-src 'self' 'unsafe-inline' https:;",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:;",
      `connect-src 'self' ${apiUrl} https:;`,
    ].join(" ");
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...ONE_HOST,
      ...HIDDEN_IN_V1.map((source) => ({ source, destination: "/web/catalogue", permanent: false })),
      { source: "/abonnements", destination: "/web/abonnements", permanent: true },
      { source: "/prodsurmesure", destination: "/web/prodsurmesure", permanent: true },
      { source: "/tarification", destination: "/web/tarification", permanent: true },
      { source: "/programmefidelite", destination: "/web/programmefidelite", permanent: true },
      { source: "/cgu", destination: "/web/cgu", permanent: true },
      { source: "/cgv", destination: "/web/cgv", permanent: true },
      { source: "/faq", destination: "/web/faq", permanent: true },
      { source: "/politique", destination: "/web/politique", permanent: true },
      { source: "/mentions", destination: "/web/mentions", permanent: true },
      { source: "/retractation", destination: "/web/retractation", permanent: true },
      { source: "/notrehistoire", destination: "/web/notrehistoire", permanent: true },
      { source: "/vendeur", destination: "/web/vendeur", permanent: true },
      { source: "/contact", destination: "/web/contact", permanent: true },
      { source: "/cartecadeau", destination: "/web/cartes-cadeau", permanent: true },
      { source: "/panier", destination: "/web/panier", permanent: true },
      { source: "/profil", destination: "/web/profil", permanent: true },
      { source: "/account", destination: "/web/account", permanent: true },
      { source: "/marketplace", destination: "/web/marketplace", permanent: true },
      { source: "/catalogue", destination: "/web/catalogue", permanent: true },
      // Lien court d'une prod, à mettre sous un TikTok : beatmakerz.fr/prod/<id>
      { source: "/prod/:id", destination: "/web/prod/:id", permanent: true },
      { source: "/sur-mesure", destination: "/web/prodsurmesure", permanent: true },
    ];
  },
};
module.exports = nextConfig;

// En développement, donne accès aux liaisons Cloudflare (sans effet en production).
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev()).catch(() => {});
}
