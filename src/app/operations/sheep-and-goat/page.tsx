export const metadata = {
  title: "Sheep and Goat Farming | Operations | Farmwithcoco",
  description: "Learn profitable small ruminant production."
}

export default function SheepGoatFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Sheep and Goat Farming</h1>
          <p className="hero-desc">
            Maximize your returns with efficient small ruminant management.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Sheep and goat farming (small ruminants) is a highly profitable venture with low capital entry. We teach you how to manage breeding, feeding, and health to ensure rapid flock multiplication and high meat yield.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Breed selection for meat or milk</li>
              <li>Housing and fencing</li>
              <li>Pasture management and supplemental feeding</li>
              <li>Breeding cycles and kidding/lambing care</li>
              <li>Disease prevention and hoof care</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}