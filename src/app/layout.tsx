import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zip's — Stay for pie",
  description:
    "Breakfast, lunch and good coffee, all day, on Main Street. The pie is usually gone by two. 214 Main Street, Marfa, Texas 79843.",
  keywords: ["Zip's", "Cafe Zip", "Marfa diner", "cherry pie", "breakfast", "coffee"],
  openGraph: {
    title: "Zip's — Stay for pie",
    description:
      "Eggs from down the road, bread baked at five, and a coffee pot that never runs dry.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d3f87",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/slow-morning.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/general-sans-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/general-sans-500.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
