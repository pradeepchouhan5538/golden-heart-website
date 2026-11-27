
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Golden Heart Hospital Jabalpur",
  description:
    "Golden Heart Multispeciality Hospital, Jabalpur — quality cardiac care and multispeciality medical services.",
     icons: {
    icon: "/ghicon.webp",
    shortcut: "/ghicon.webp",
    apple: "/ghicon.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col">

        <Header />

        <div className="flex-1">
          {children}
        </div>

        <Footer />

      </body>
    </html>
  );
}
