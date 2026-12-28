const benefits = [
  {
    icon: "🚚",
    title: "Free Delivery",
    description: "Enjoy free delivery on eligible orders."
  },
  {
    icon: "🔒",
    title: "Secure Payments",
    description: "Your payment information stays protected."
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    description: "Simple and convenient return process."
  },
  {
    icon: "🎧",
    title: "Customer Support",
    description: "We're here to help you."
  }
];

function BenefitsSection() {
  return (
    <section className="benefits-section">
      <div className="section-heading">
        <div>
          <span className="section-label">WHY SHOPEASE</span>
          <h2>Shopping Made Better</h2>
        </div>
      </div>

      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <div className="benefit-card" key={benefit.title}>
            <span className="benefit-icon">{benefit.icon}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BenefitsSection;