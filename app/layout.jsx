import "./globals.css";

export const metadata = {
  title: "Qisa | Sitio en construcción",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
