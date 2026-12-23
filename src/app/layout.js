import SiteShell from "@/components/SiteShell";

const title = "Gaurav Verma — Backend Engineer";
const description =
  "Backend Engineer at OnePercent Club in Bengaluru. Go, MongoDB, ClickHouse, AWS — backend systems, data platforms, and reliability.";

export const metadata = {
  metadataBase: new URL("https://www.gaurav23v.app"),
  title,
  description,
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title,
    description,
    url: "https://www.gaurav23v.app/",
    siteName: "Gaurav Verma",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
