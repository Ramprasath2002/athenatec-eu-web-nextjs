import type { Metadata } from "next";
import "../styles/globals.scss";
import { LocaleProvider } from "./components/LocaleProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import EuControls from "./components/EuControls";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: {
    default:
      "Athena Technology Solutions Europe | Siemens Opcenter MES & Smart Manufacturing Hub",
    template: "%s | Athena Technology Solutions Europe",
  },
  description:
    "Athena Technology, Unipessoal, Lda. delivers Siemens Opcenter MES & APS, enterprise MES integration, ERP, cybersecurity, and FabOrchestrator.AI across Portugal and the European Union.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LocaleProvider>
          {/* <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a> */}
          <Header />
          <main id="main-content">{children}</main>
          <EuControls />
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
