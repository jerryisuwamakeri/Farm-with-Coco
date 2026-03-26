export const metadata = {
  title: "Cereal Farming | Operations | Farmwithcoco",
  description: "Learn large-scale, sustainable cereal crop production."
}

export default function CerealFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Cereal Farming</h1>
          <p className="hero-desc">
            Drive food security through scalable cereal crop production.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Cereals like maize, rice, and sorghum are the backbone of global food security. We train farmers on mechanized land preparation, improved seed varieties, and modern agronomic practices to maximize yield per hectare.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Land preparation and soil testing</li>
              <li>Seed selection and planting density</li>
              <li>Weed control and fertilizer application</li>
              <li>Mechanized harvesting</li>
              <li>Drying and bulk storage solutions</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}