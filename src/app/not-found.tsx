import localFont from "next/font/local";
import { I18nProvider } from "@/components/i18n/i18n-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { siteUrl } from "@/lib/metadata";
import { getDictionary } from "@/lib/i18n/dictionaries";
import LocalizedNotFound from "./[lang]/not-found";
import "./globals.css";

const body = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 1000",
});

const handwriting = localFont({
  src: "../../node_modules/@fontsource/caveat/files/caveat-latin-400-normal.woff2",
  variable: "--font-handwriting",
  display: "swap",
  weight: "400",
});

const editorial = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/libre-baskerville/files/libre-baskerville-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/libre-baskerville/files/libre-baskerville-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata = {
  metadataBase: siteUrl,
  title: "404 — Page Not Found | TextGenerators.online",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function RootNotFound() {
  const dict = getDictionary("en");

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${body.variable} ${editorial.variable} ${handwriting.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <I18nProvider locale="en" dict={dict}>
          <Header />
          <LocalizedNotFound />
          <Footer locale="en" dict={dict} />
        </I18nProvider>
      </body>
    </html>
  );
}
