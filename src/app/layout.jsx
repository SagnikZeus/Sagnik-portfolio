import "./globals.css";

export const metadata = {
  title: "Sagnik Goswami — Portfolio",
  description:
    "Mechanical Engineering undergraduate focused on EV battery systems, thermal control and reliability. Builds validated supervisory and predictive decision logic from physical-system understanding.",
  keywords: [
    "Sagnik Goswami",
    "Mechanical Engineering",
    "EV Battery Systems",
    "Thermal Control",
    "IEM Kolkata",
    "Battery BMS",
    "SEVIS",
    "BWRS",
  ],
  openGraph: {
    title: "Sagnik Goswami — Portfolio",
    description:
      "Mechanical Engineering undergraduate focused on EV battery systems, thermal control and reliability.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Analytics placeholder — activate by replacing with actual provider */}
        {/* <Script src="..." strategy="afterInteractive" /> */}
      </head>
      <body>{children}</body>
    </html>
  );
}
