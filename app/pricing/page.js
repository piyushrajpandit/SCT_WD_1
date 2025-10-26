export default function PricingPage() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#f0f0f0", padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Pricing Plans</h1>
      <p style={{ color: "#555", marginBottom: "2rem", maxWidth: "500px", margin: "0 auto" }}>
        Pick a plan that fits your vlogging goals. Upgrade anytime as your audience grows.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem" }}>
        
        {/* Free Plan */}
        <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "8px", width: "250px" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Free</h2>
          <p style={{ color: "#777", marginBottom: "1rem" }}>₹0 / month</p>
          <ul style={{ color: "#555", marginBottom: "1rem", textAlign: "left" }}>
            <li>Upload up to 5 videos</li>
            <li>Basic analytics</li>
            <li>Community support</li>
          </ul>
          <button style={{ padding: "0.5rem 1rem", borderRadius: "5px", backgroundColor: "#333", color: "#fff", border: "none", cursor: "pointer" }}>
            Get Started
          </button>
        </div>

        {/* Starter Plan */}
        <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "8px", border: "2px solid #007bff", width: "250px" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#007bff" }}>Starter</h2>
          <p style={{ color: "#777", marginBottom: "1rem" }}>₹499 / month</p>
          <ul style={{ color: "#555", marginBottom: "1rem", textAlign: "left" }}>
            <li>Unlimited video uploads</li>
            <li>Detailed analytics</li>
            <li>Email support</li>
          </ul>
          <button style={{ padding: "0.5rem 1rem", borderRadius: "5px", backgroundColor: "#007bff", color: "#fff", border: "none", cursor: "pointer" }}>
            Choose Plan
          </button>
        </div>

        {/* Pro Plan */}
        <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "8px", width: "250px" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Pro</h2>
          <p style={{ color: "#777", marginBottom: "1rem" }}>₹999 / month</p>
          <ul style={{ color: "#555", marginBottom: "1rem", textAlign: "left" }}>
            <li>Everything in Starter</li>
            <li>Priority support</li>
            <li>Early feature access</li>
          </ul>
          <button style={{ padding: "0.5rem 1rem", borderRadius: "5px", backgroundColor: "#333", color: "#fff", border: "none", cursor: "pointer" }}>
            Go Pro
          </button>
        </div>

      </div>
    </main>
  );
}
