import Link from "next/link";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ArrowUp, Mail } from "lucide-react";
import { Header } from "./header";
import { origin, owner } from "./content";
import "./globals.css";
const sans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--sans",
  weight: "100 900",
});
const mono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--mono",
  weight: "100 900",
});
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  applicationName: "Nexus Forge",
  twitter: { card: "summary_large_image" },
  title: "Vaishnav Yewale — AI & ML Engineering | Nexus Forge",
  description:
    "Explore Vaishnav Yewale’s engineering portfolio featuring machine learning applications, applied AI, data systems and software engineering projects.",
};
async function Year() {
  "use cache";
  return new Date().getFullYear();
}
function Brand() {
  return (
    <Link className="brand" href="/#home">
      <svg aria-hidden="true" viewBox="0 0 44 32">
        <path
          fill="currentColor"
          d="M1 30V2h6l12 17V2h24l-4 6H25v22h-6L7 13v17z"
        />
        <path fill="var(--blue)" d="M28 13h11l-4 6h-7z" />
      </svg>
      NEXUS FORGE
    </Link>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={sans.variable + " " + mono.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}',
          }}
        />
        <noscript>
          <style>
            {
              ".js{display:none!important}header{position:static}.bar{flex-wrap:wrap;height:auto;padding:14px 0}.bar nav{display:flex;position:static;flex-wrap:wrap;width:100%;gap:12px}"
            }
          </style>
        </noscript>
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header>
          <Brand />
        </Header>
        {children}
        <footer>
          <div className="wrap">
            <Brand />
            <span>
              © <Year /> {owner.name}
            </span>
            <a href={owner.github}>GitHub</a>
            <a href={owner.linkedin}>LinkedIn</a>
            <a aria-label="Email Vaishnav" href={"mailto:" + owner.email}>
              <Mail />
            </a>
            <a href="#top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
