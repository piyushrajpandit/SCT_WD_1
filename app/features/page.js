// app/features/page.js
"use client"

export default function Features() {
  return (
    <main style={{ backgroundColor: "#111827", color: "#f0f0f0", minHeight: "100vh", padding: "4rem 1.5rem", textAlign: "center" }}>
      
      {/* Title */}
      <section style={{ marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#14b8a6", marginBottom: "1rem" }}>
          Features
        </h1>
        <p style={{ color: "#aaa", maxWidth: "600px", margin: "0 auto" }}>
          Here are some features that make our vlogging website awesome and easy to use.
        </p>
      </section>

      {/* Features List */}
      <section style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>
        
        {[
          { title: "Easy Uploads", desc: "Quickly upload your vlogs without complicated steps." },
          { title: "Watch Anywhere", desc: "Your audience can enjoy videos on any device, anytime." },
          { title: "Engage Viewers", desc: "Viewers can comment, like, and share your videos easily." },
          { title: "Grow Your Channel", desc: "See what’s popular and improve with viewer feedback." },
          { title: "Personal Dashboard", desc: "Manage your uploads, stats, and settings in one place." },
          { title: "Secure & Fast", desc: "We keep your content safe and make everything run smoothly." }
        ].map((feature, idx) => (
          <div key={idx} style={{ background: "#1f2937", padding: "1.5rem", borderRadius: "12px", flex: "1 1 250px", textAlign: "center", transition: "0.3s" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#14b8a6", marginBottom: "0.5rem" }}>{feature.title}</h2>
            <p style={{ color: "#aaa" }}>{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section style={{ marginTop: "4rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#14b8a6", marginBottom: "1rem" }}>
          Start Your Vlogging Journey Today
        </h2>
        <a
          href="/"
          style={{ display: "inline-block", backgroundColor: "#14b8a6", color: "#111827", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "600", textDecoration: "none", transition: "0.3s" }}
        >
          Go to Home
        </a>
      </section>

    </main>
  )
}
