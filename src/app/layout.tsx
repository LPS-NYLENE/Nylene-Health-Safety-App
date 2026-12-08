import type { Metadata } from "next";
import { IBM_Plex_Sans, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plex = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nylene Health & Safety",
  description:
    "Plant health and safety reporting for operators and administrators.",
  icons: {
    icon: [
      {
        url: "https://nylene.com/wp-content/uploads/2023/03/NYLENE-LOGO-Web.svg",
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${plex.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
