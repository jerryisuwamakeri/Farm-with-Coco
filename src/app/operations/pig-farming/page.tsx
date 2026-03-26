export const metadata = {
  title: "Pig Farming | Operations | Farmwithcoco",
  description: "Modern commercial pig farming and pork production."
}

export default function PigFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Pig Farming</h1>
          <p className="hero-desc">
            Scale your operations with high-yield commercial pig farming.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Piggery is known for its high feed-to-meat conversion ratio and large litter sizes. Our training focuses on modern housing, hygiene, and nutrition to run a highly profitable commercial piggery without the traditional nuisances.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Pen construction and waste management</li>
              <li>Breeding and genetics</li>
              <li>Sow and piglet management</li>
              <li>Feed formulation for rapid growth</li>
              <li>Disease control and biosecurity</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}