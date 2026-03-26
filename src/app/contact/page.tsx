import Link from "next/link"
import { MessageCircle, Phone, Mail } from "lucide-react"

function Facebook({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

export const metadata = {
  title: "Contact | Farmwithcoco",
  description: "Contact Farmwithcoco via phone, email, WhatsApp, Facebook, or TikTok."
}

export default function ContactPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-desc">We&apos;re here to serve you better in divers ways possible.</p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Direct Lines</h3>
            <ul className="social-list">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={18} />
                <a href="tel:09028508786">0902 850 8786</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={18} />
                <a href="mailto:info@farmwithcoco.com.ng">info@farmwithcoco.com.ng</a>
              </li>
            </ul>
          </div>
          <div className="feature-item">
            <h3>Social Media</h3>
            <ul className="social-list">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Facebook size={18} />
                <a href="https://www.facebook.com/profile.php?id=61563395624452" target="_blank" rel="noreferrer">Facebook: Farmwithcoco</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                <a href="https://www.tiktok.com/@farmwithcoco" target="_blank" rel="noreferrer">TikTok: farmwithcoco</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageCircle size={18} />
                <a href="https://chat.whatsapp.com/EmCAqKZoPlm9kxJaV0Mttv?mode=gi_t" target="_blank" rel="noreferrer">WhatsApp group</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
