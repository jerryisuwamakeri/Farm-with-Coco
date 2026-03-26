export const metadata = {
  title: "Legumes Farming | Operations | Farmwithcoco",
  description: "Improve soil health and yield with modern legume farming."
}

export default function LegumesFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Legumes Farming</h1>
          <p className="hero-desc">
            Cultivate protein-rich crops that naturally regenerate your soil.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Legumes (such as soybeans, groundnuts, and cowpeas) are crucial for both human nutrition and soil health through nitrogen fixation. Our training teaches you how to integrate legumes into crop rotation cycles for maximum ecological and economic benefit.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Crop rotation and intercropping</li>
              <li>Inoculation and nitrogen fixation</li>
              <li>Pest and disease management</li>
              <li>Harvesting techniques</li>
              <li>Storage to prevent post-harvest loss</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}