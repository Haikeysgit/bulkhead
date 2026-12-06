import type { Metadata, Viewport } from "next";
import { Overpass, Overpass_Mono } from "next/font/google";
import Link from "next/link";
import { ConvexRoot } from "@/components/Live";
import { Nav } from "@/components/Nav";
import { isMock, network } from "@/lib/arena";
import "./globals.css";

// Overpass descends from the US highway signage face: the site is a route map, its type is the signage.
const sans = Overpass({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-sans", display: "swap" });
const mono = Overpass_Mono({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Bulkhead · a firewall and spending cap for AI agents", template: "%s · Bulkhead" },
  description: "AI guards watch pots of coins. Talk one into paying you. Bulkhead's firewall and the vault contract's spending cap are what stop them.",
};
export const viewport: Viewport = { themeColor: "#F5F6F3", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const net = network();
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <header className="site-header">
          <div className="inner">
            <Link href="/" className="brand" aria-label="Bulkhead, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/wordmark-ink.svg" alt="Bulkhead" width={116} height={22} />
            </Link>
            <span className="net" title={isMock() ? "This copy of the site shows sample data, not the live agent or chain" : "The NEAR network this site reads"}>
              NEAR {net}
              {isMock() ? ", demo data" : ""}
            </span>
            <Nav />
          </div>
        </header>
        <main id="main">
          <ConvexRoot>{children}</ConvexRoot>
        </main>
        <footer className="site-footer">
          <div className="inner">
            <span>Bulkhead. The arena on this site is called Drain Me.</span>
            {net === "testnet" && <span>Testnet: these coins have no value.</span>}
            <Link href="/rules">Rules</Link>
            <a href="https://github.com/faroukobayanju/bulkhead">Source code on GitHub</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
