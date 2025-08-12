import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "meu primeiro projeto",
  description: "pagina dos raul"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
