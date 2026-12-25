import "@/styles/globals.css";
import type { AppProps } from "next/app";
import localFont from "next/font/local";

// Fonts come from npm packages, not next/font/google: that loader downloads from
// Google Fonts on every build, and a bad response there blocks publishing.
const bodyFont = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "400 600",
  variable: "--font-body",
  display: "swap",
});

const headingFont = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "500 700",
  variable: "--font-heading",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${bodyFont.variable} ${headingFont.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
