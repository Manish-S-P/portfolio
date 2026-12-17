import type { Metadata } from "next";
import localFont from "next/font/local";
import Cursor from "@/components/Cursor";
import "./globals.css";

// Archivo variable font (weight 100–900, width 62–125%), self-hosted so builds never depend on Google Fonts.
const archivo = localFont({
  src: [
    { path: "./fonts/archivo-latin-wdth-normal.woff2", style: "normal" },
    { path: "./fonts/archivo-latin-wdth-italic.woff2", style: "italic" },
  ],
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manishsp.vercel.app"),
  title: "Manish S P, Software Engineer",
  description: "Software engineer in Bengaluru building web applications end to end. Projects: StashIT, Coastly and Night Crew.",
  openGraph: { title: "Manish S P, Software Engineer", description: "Software engineer in Bengaluru building web applications end to end.", type: "website" },
};

// Runs before first paint: marks JS as available and plays the intro once per browser session.
const boot = `{const d=document.documentElement;d.classList.add("js");try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!location.hash&&location.pathname==="/"&&!sessionStorage.getItem("seen")){d.classList.add("pre");sessionStorage.setItem("seen","1")}}catch(e){}}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        {children}
        <Cursor />
      </body>
    </html>
  );
}
