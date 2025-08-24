// import Head from "next/head";
import "./globals.css";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <Head> */}
      <title> CineHub - Discover Films</title>
      <meta name="description" content="Find your next favourite movie" />
      {/* </Head> */}
      <body>
        <Header />
        <main className="w-full p-4 min-h-screen dark:bg-gray-800 text-black dark:text-white">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
