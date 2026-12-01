import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Ahmad Fajar Muharam — Business & Partnerships",
  description:
    "Indonesian professional in account management, business development, partnerships, events, and customer experience.",
  openGraph: {
    title: "Ahmad Fajar Muharam — Business & Partnerships",
    description:
      "Indonesian professional in account management, business development, partnerships, events, and customer experience.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
