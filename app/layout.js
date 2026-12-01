import "./globals.css";
import { Inter, Fraunces } from "next/font/google";
import { Header, Footer } from "../components/Site";
import Analytics from "../components/Analytics";

const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--serif" });

export const metadata = {
  metadataBase: new URL("https://www.obctomas.com"),
  title: {
    default: "Tomas Avaro Acosta | On-Board Courier (OBC) in Barcelona",
    template: "%s | Tomas Avaro Acosta",
  },
  description:
    "On-board courier (OBC), hand-carry and urgent international shipments from Barcelona, including first and last mile. Personal escort of time-critical cargo.",
  openGraph: {
    type: "website",
    siteName: "Tomas Avaro Acosta",
    locale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Tomas Avaro Acosta",
  url: "https://www.obctomas.com",
  description:
    "On-board courier, hand-carry and urgent international shipment services, including first and last mile.",
  address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  founder: { "@type": "Person", name: "Tomas Avaro Acosta" },
  email: "info@obctomas.com",
};

export default function Root({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}