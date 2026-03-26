export const metadata = {
  title: "About | Farmwithcoco",
  description:
    "Farmwithcoco is an integrated agricultural platform training youth and prospective farmers on modern, sustainable agriculture."
}

export default function AboutPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">About Us</h1>
          <p className="hero-desc">
            Learn more about our mission to groom youth for a legitimate living through modern agriculture.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Our Aim</h3>
            <p>
              To groom youth to picture agriculture as a legitimate way a living can be driven from. 
              We aim to break the stereotype of farming as a poor man&apos;s job and elevate it to a highly profitable, modern business venture.
            </p>
          </div>
          <div className="feature-item">
            <h3>Our Approach</h3>
            <p>
              We integrate the old way and also use the advance way (technology) to see how we create an enabling environment for sustainable agriculture.
              By blending indigenous knowledge with modern agricultural technology, we create scalable systems that ensure food security while preserving the ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="feature-item">
            <h3>Who We Are</h3>
            <p>
              Farmwithcoco is a dynamic agricultural training and consulting platform dedicated to empowering the next generation of farmers. 
              We provide practical, hands-on experience alongside comprehensive E-learning modules. Our focus spans across extensive animal production, diverse crop cultivation, and specialized feed formulation.
            </p>
          </div>
          <div className="feature-item">
            <h3>Our Impact</h3>
            <p>
              By providing accessible education and expert consulting, we are building a network of self-sufficient agricultural entrepreneurs. 
              Our trainees are equipped to start and manage successful farm operations, contributing to local economies and global food supply chains.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

