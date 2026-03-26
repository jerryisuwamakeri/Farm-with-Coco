export const metadata = {
  title: "Poultry Farming | Operations | Farmwithcoco",
  description: "Comprehensive poultry farming training from egg to market."
}

export default function PoultryFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Poultry Farming</h1>
          <p className="hero-desc">
            Build a thriving poultry business with modern management techniques.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Whether you are interested in broilers for meat or layers for egg production, our training equips you with the necessary skills to manage a healthy, highly productive flock.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Housing and equipment setup</li>
              <li>Brooding and chick management</li>
              <li>Feed formulation and nutrition</li>
              <li>Vaccination and biosecurity</li>
              <li>Marketing and sales strategies</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}