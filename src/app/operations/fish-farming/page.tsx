export const metadata = {
  title: "Fish Farming | Operations | Farmwithcoco",
  description: "Learn sustainable and profitable fish farming practices with Farmwithcoco."
}

export default function FishFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Fish Farming</h1>
          <p className="hero-desc">
            Master the art and science of aquaculture.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Our fish farming training covers everything from selecting the right species and pond construction to water quality management and disease control.
              We focus on high-yield, sustainable practices that ensure profitability.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Pond design and construction</li>
              <li>Fingerling selection and stocking</li>
              <li>Water quality management</li>
              <li>Feeding strategies and nutrition</li>
              <li>Harvesting and post-harvest handling</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}