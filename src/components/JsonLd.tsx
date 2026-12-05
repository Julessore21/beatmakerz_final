import { jsonLdText } from "@/lib/jsonld";

/** Un bloc JSON-LD rendu dans le HTML du serveur (lu par les moteurs et les IA). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />;
}
