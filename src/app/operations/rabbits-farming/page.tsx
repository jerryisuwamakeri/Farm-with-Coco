export const metadata = {
  title: "Rabbits Farming | Operations | Farmwithcoco",
  description: "Learn intensive rabbit farming for meat and breeding."
}

export default function RabbitsFarmingPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Rabbits Farming</h1>
          <p className="hero-desc">
            Discover the potential of micro-livestock with intensive rabbit farming.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Overview</h3>
            <p>
              Rabbit farming (Cuniculture) requires minimal space but offers high turnover due to their rapid reproductive cycle. We teach you how to set up, feed, and manage rabbits for meat, fur, or as breeding stock.
            </p>
          </div>
          <div className="feature-item">
            <h3>Key Topics</h3>
            <ul>
              <li>Hutch design and placement</li>
              <li>Breeding and kindling management</li>
              <li>Forage selection and pelleted feeding</li>
              <li>Common diseases and sanitation</li>
              <li>Market opportunities for rabbit meat</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}