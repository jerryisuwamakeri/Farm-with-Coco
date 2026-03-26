export const metadata = {
  title: "Vegetable Production | Operations | Farmwithcoco",
  description: "Learn modern horticultural practices for vegetable production."
}

export default function VegetableProductionPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Vegetable Production</h1>
          <p className="hero-desc">
            Master horticultural practices for high-yield, continuous harvest.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Vegetable farming offers fast cash turnaround. Our training covers both open-field and greenhouse (protected) cultivation, focusing on pest management, irrigation, and soil fertility to ensure year-round production.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Nursery establishment and transplanting</li>
              <li>Drip irrigation and fertigation</li>
              <li>Integrated Pest Management (IPM)</li>
              <li>Greenhouse and shade net farming</li>
              <li>Post-harvest handling and packaging</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}