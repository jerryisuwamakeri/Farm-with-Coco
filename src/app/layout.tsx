import type { Metadata } from "next"
import type { ReactNode } from "react"
import SiteHeader from "@/components/SiteHeader"
import "./globals.css"

export const metadata: Metadata = {
  title: "Farmwithcoco",
  description:
    "An integrated agricultural platform training youth and prospective farmers on modern, sustainable agriculture.",
  metadataBase: new URL("https://farmwithcoco.com.ng")
}

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main">{children}</div>
        <footer className="footer">
          <div className="container footer-inner">
            <span>© {new Date().getFullYear()} Farmwithcoco</span>
            <span>Built by Makeri Weblinks Technologies</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
