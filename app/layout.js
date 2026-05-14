import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Link from "next/link"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "Racines Vertes",
  description: "Plateforme de médecine traditionnelle africaine",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        <nav className="bg-green-800 text-white px-6 py-4 flex gap-6">
          <Link href="/" className="text-white hover:text-green-200">
            Accueil
          </Link>
          {" "}
          <Link href="/plantes" className="text-white hover:text-green-200">
            Plantes
          </Link>
          {" "}
          <Link href="/contact" className="text-white hover:text-green-200">
            Contact
          </Link>
          {" "}
          <Link href="/praticiens" className="text-white hover:text-green-200">
            Praticiens
          </Link>
        </nav>

        <main>
          {children}
        </main>

      </body>
    </html>
  )
}