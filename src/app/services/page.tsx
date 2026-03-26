export const metadata = {
  title: "Services | Farmwithcoco",
  description: "Agricultural training and consult services."
}

import Link from "next/link"

export default function ServicesPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Services</h1>
          <p className="hero-desc">
            Agricultural training and consult services are offered so fill free to reach out.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Training Programs</h3>
            <p>
              We conduct both physical and online training (E-learning) so as to meet individual all around the world.
              Our comprehensive courses cover everything from basic farm setup to advanced yield optimization.
            </p>
            <ul>
              <li>On-site practical workshops</li>
              <li>Virtual E-learning modules</li>
              <li>Farm management certification</li>
              <li>Post-training mentorship</li>
            </ul>
          </div>
          <div className="feature-item">
            <h3>Consulting Services</h3>
            <p>
              Expert guidance for your farming operations. We provide tailored advice to help you scale your agricultural business efficiently and sustainably.
            </p>
            <ul>
              <li>Farm setup and infrastructure planning</li>
              <li>Disease management and prevention</li>
              <li>Feed formulation strategies</li>
              <li>Market analysis and sales strategies</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}

