import "./globals.css";
import {Barlow_Condensed} from "next/font/google"

export const metadata = {
  title: "HOME PAGE",
  description: "BELAJAR GSAP",
};

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700"],
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.className}h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
