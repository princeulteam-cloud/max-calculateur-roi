export const metadata = {
  title: "Combien tu perds sans MAX ? | Calculateur ROI Artisan BTP",
  description:
    "Découvre en 60 secondes combien te coûte ta gestion admin. Devis, relances, temps perdu — calcule ton manque à gagner réel.",
  openGraph: {
    title: "Combien tu perds sans MAX ?",
    description:
      "Calcule en 60 sec combien te coûte ta gestion admin — devis, relances, temps perdu.",
    type: "website",
    locale: "fr_FR",
    siteName: "MAX — L'assistant IA des artisan(e)s du BTP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Combien tu perds sans MAX ?",
    description:
      "Calcule en 60 sec combien te coûte ta gestion admin.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F0F0F",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0, background: "#0F0F0F", minHeight: "100vh" }}>
        {children}
      </body>
    </html>
  );
}
