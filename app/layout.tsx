import type { Metadata } from "next";
import { Noticia_Text, Pavanam } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";

const noticiaText = Noticia_Text({
  variable: "--font-noticia-text",
  weight: "700",
  subsets: ["latin"],
});

const pavanam = Pavanam({
  variable: "--font-pavanam",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Liam's Site",
  description: "Liam Hade's public website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint so the page doesn't flash the wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${noticiaText.variable} ${pavanam.variable} antialiased`}
      >
        <SiteHeader />
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
