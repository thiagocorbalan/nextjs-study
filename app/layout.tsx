import {Header} from "@/src/components/Header";
import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Next JS do zero!',
  description: 'Aprendendo Next JS do zero',
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body
        className={`antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
