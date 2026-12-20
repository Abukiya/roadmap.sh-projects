import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";
import { getArticles } from "@/features/articles/api/get-articles";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Plaintext — Notes on making small software work",
  description:
    "Articles and field notes on shipping independent software, plain-text workflows, and keeping things simple.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const articleCount = (await getArticles()).length;
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full scroll-pt-16 antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface selection:bg-light-primary selection:text-light-on-primary">
        <SiteHeader />
        {children}
        <SiteFooter articleCount={articleCount} />
      </body>
    </html>
  );
}
