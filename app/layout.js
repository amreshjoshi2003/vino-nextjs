import "./globals.css";

export const metadata = {
  title: "Vino",
  description: "Premium Wine Collection",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}