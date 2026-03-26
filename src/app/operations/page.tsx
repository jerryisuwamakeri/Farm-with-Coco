import Link from "next/link"

export const metadata = {
  title: "Operations | Farmwithcoco",
  description: "Animal production, crops, and feed formulation."
}

export default function OperationsPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Operations</h1>
          <p className="hero-desc">
            Explore our areas of expertise in both animal and crop production.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-3">
          <div className="feature-item">
            <h3>Animal Production</h3>
            <ul>
              <li><Link href="/operations/fish-farming">Fish farming</Link></li>
              <li><Link href="/operations/poultry-farming">Poultry farming</Link></li>
              <li><Link href="/operations/sheep-and-goat">Sheep and goat</Link></li>
              <li><Link href="/operations/pig-farming">Pig farming</Link></li>
              <li><Link href="/operations/rabbits-farming">Rabbits farming</Link></li>
            </ul>
          </div>
          <div className="feature-item">
            <h3>Crops</h3>
            <ul>
              <li><Link href="/operations/vegetable-production">Vegetable production (horticultural practices)</Link></li>
              <li><Link href="/operations/cereal-farming">Cereal farming</Link></li>
              <li><Link href="/operations/legumes-farming">Legumes farming</Link></li>
              <li><Link href="/operations/root-and-tubers">Root and tubers farming</Link></li>
            </ul>
          </div>
          <div className="feature-item">
            <h3>Other</h3>
            <ul>
              <li>Feed and feeding formulation (where we educate you on how to make feed for your livestock)</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}

