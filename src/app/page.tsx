import Link from "next/link"
import { MessageCircle, Phone, Mail } from "lucide-react"

function Facebook({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Modern agriculture training for sustainable farming.</h1>
          <p className="hero-desc">
            Farmwithcoco is an integrated agricultural platform that have the zeal of training youth and prospective farmers on the modern system of agriculture. When we talk about modern we talking about how you can use the old way and also use the advance way (technology) to see how we create an enabling environment for sustainable agriculture.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">Reach Out</Link>
            <Link href="/about" className="btn btn-outline">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Aim</h2>
          </div>
          <div className="grid-2">
            <div>
              <p style={{ fontSize: "1.5rem", lineHeight: "1.6", color: "var(--text)", fontWeight: 500 }}>
                To groom youth to picture agriculture as a legitimate way a living can be driven from.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Operations</h2>
          </div>
          <div className="grid-2">
            <div className="feature-item">
              <h3>Under Animal Production</h3>
              <ul>
                <li>Fish farming</li>
                <li>Poultry farming</li>
                <li>Sheep and goat</li>
                <li>Pig farming</li>
                <li>Rabbits farming</li>
              </ul>
            </div>
            <div className="feature-item">
              <h3>Under Crops</h3>
              <ul>
                <li>Vegetable production (horticultural practices)</li>
                <li>Cereal farming</li>
                <li>Legumes farming</li>
                <li>Root and tubers farming</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Other & Services</h2>
            <p className="section-desc">
              The above training, we conduct both physical and online training (E-learning) so as to meet individual all around the world.
            </p>
          </div>
          <div className="grid-2">
            <div className="feature-item">
              <h3>Other</h3>
              <p>Feed and feeding formulation (where we educate you on how to make feed for your livestock).</p>
            </div>
            <div className="feature-item">
              <h3>Services</h3>
              <p>Agricultural training and consult services are offered so fill free to reach out.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Contact</h2>
            <p className="section-desc">We&apos;re here to serve you better in divers ways possible.</p>
          </div>
          <div className="grid-2">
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
        </div>
      </section>
    </main>
  )
}