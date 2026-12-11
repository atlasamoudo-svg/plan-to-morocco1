import Link from "next/link";
import { tours } from "../../tours";

export default function AtlasMountainsPage() {
  const atlasTours = tours.filter(
    (tour) => tour.region === "Atlas Mountains"
  );

  return (
    <main style={{ background: "#faf9f6", minHeight: "100vh" }}>
      <section
        style={{
          padding: "100px 24px",
          color: "white",
          textAlign: "center",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.65)),url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p>DISCOVER THE HIGH ATLAS</p>
        <h1 style={{ fontSize: "clamp(38px,6vw,64px)" }}>
          Atlas Mountains Tours
        </h1>
        <p>
          Explore Berber villages, beautiful valleys and unforgettable
          mountain adventures.
        </p>
        <Link href="/" style={{ color: "white" }}>
          ← Back to Home
        </Link>
      </section>

      <section style={{ maxWidth: "1150px", margin: "auto", padding: "60px 24px" }}>
        <h2>Explore Our Atlas Mountains Tours</h2>
        <p>Discover our private mountain experiences in Morocco.</p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "25px",
            marginTop: "35px",
          }}
        >
          {atlasTours.map((tour) => (
            <article
              key={tour.slug}
              style={{
                background: "white",
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 4px 18px rgba(0,0,0,.08)",
              }}
            >
              <img
                src={tour.image}
                alt={tour.title}
                style={{ width: "100%", height: "210px", objectFit: "cover" }}
              />
              <div style={{ padding: "22px" }}>
                <p>📍 {tour.location}</p>
                <h3>{tour.title}</h3>
                <p>🕒 {tour.duration}</p>
                <p>{tour.description}</p>
                <Link
                  href={`/tours/${tour.slug}`}
                  style={{
                    display: "inline-block",
                    background: "#a64b32",
                    color: "white",
                    padding: "12px 20px",
                    borderRadius: "7px",
                    textDecoration: "none",
                  }}
                >
                  Discover Tour →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
