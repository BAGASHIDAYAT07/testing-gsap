import "../globals.css";
import { Barlow_Condensed } from "next/font/google";
import { Nav, Footer } from "./navFooter";

export const metadata = {
  title: "BELAJAR 3",
  description: "BELAJAR 3 GSAP",
};

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.className}h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
