// "/" has no content of its own: send visitors to the English site.
import Link from "next/link";

// Static export can't use server redirects, so this uses a meta refresh plus a JS fallback.
export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: "location.replace('/en/')" }} />
      <p style={{ padding: 24, fontFamily: "system-ui" }}>
        <Link href="/en/">Continue to Bayt Logistics →</Link>
      </p>
    </>
  );
}
