import { person as p } from "./content";
import type { Metadata } from "next";
import "./styles.css";
const title = p.name + " | " + p.brand + " • " + p.title;
export const metadata: Metadata = {
  title,
  description: p.intro,
  icons: { icon: "/mark.svg" },
  ...(p.siteURL
    ? { metadataBase: new URL(p.siteURL), alternates: { canonical: p.siteURL } }
    : {}),
  openGraph: {
    title,
    description: p.intro,
    type: "website",
    siteName: p.brand,
    ...(p.siteURL
      ? {
          url: p.siteURL,
          images: [{ url: "/share.jpg", width: 1200, height: 630, alt: title }],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: p.intro,
    ...(p.siteURL ? { images: ["/share.jpg"] } : {}),
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
