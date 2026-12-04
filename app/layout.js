import "./globals.css";

export const metadata = {
  title: "Zirak | Your personal SEO agent",
  description: "Zirak scans your competitors in your target country, publishes and refreshes articles daily, and answers your customers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
