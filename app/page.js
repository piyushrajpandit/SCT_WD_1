// app/page.js
"use client"

export default function Home() {
  return (
    <main style={{ backgroundColor: "#111827", color: "#f0f0f0", minHeight: "100vh", textAlign: "center", padding: "2rem" }}>
      
      {/* Hero Section */}
      <section style={{ padding: "6rem 1rem" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#14b8a6" }}>Welcome to My Vlog</h1>
        <p style={{ color: "#aaa", margin: "1rem 0", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
          Capturing moments, sharing stories, and living loud — one frame at a time.
        </p>
        <a
          href="#about"
          style={{ backgroundColor: "#14b8a6", color: "#111827", padding: "0.5rem 1.5rem", borderRadius: "8px", textDecoration: "none" }}
        >
          About Me
        </a>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: "6rem 1rem" }}>
        <h2 style={{ fontSize: "2rem", color: "#14b8a6" }}>About Me</h2>
        <p style={{ color: "#aaa", marginTop: "1rem", lineHeight: "1.7", maxWidth: "700px", marginLeft: "auto", marginRight: "auto" }}>
          Hey! I'm a creator who loves exploring the world. My vlog shares travel stories, lifestyle adventures, and fun moments.  
          I started this vlog to capture memories and connect with people who enjoy adventure and creativity.
        </p>
      </section>

      {/* My Journey Section */}
      <section style={{ padding: "6rem 1rem", backgroundColor: "#1f2937" }}>
        <h2 style={{ fontSize: "2rem", color: "#14b8a6" }}>My Journey</h2>
        <p style={{ color: "#aaa", marginTop: "1rem", lineHeight: "1.7", maxWidth: "700px", marginLeft: "auto", marginRight: "auto" }}>
          I started vlogging a few years ago. At first, it was just about sharing trips with friends.  
          But then it grew into something bigger — capturing real-life stories and moments that inspire others.
        </p>
      </section>

      {/* Fun Facts Section */}
      <section style={{ padding: "6rem 1rem" }}>
        <h2 style={{ fontSize: "2rem", color: "#14b8a6" }}>Fun Facts</h2>
        <p style={{ color: "#aaa", marginTop: "1rem", lineHeight: "1.7", maxWidth: "700px", marginLeft: "auto", marginRight: "auto" }}>
          - I love coffee almost as much as I love filming. <br/>
          - Sometimes I talk to my camera like it’s a person. <br/>
          - My favorite editing software? Well… trial and error mostly.
        </p>
      </section>

      {/* Footer / CTA */}
      <section style={{ padding: "6rem 1rem", backgroundColor: "#1f2937" }}>
        <h2 style={{ fontSize: "1.5rem", color: "#14b8a6" }}>Start Your Journey</h2>
        <p style={{ color: "#aaa", marginTop: "0.5rem" }}>Check out my vlogs and blog to see more adventures.</p>
      </section>

    </main>
  )
}
