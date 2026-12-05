import React from "react";

/**
 * Renders schema.org structured data as JSON-LD.
 * `<` is escaped so the payload can never close the script tag (XSS safe).
 */
export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
