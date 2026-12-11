import Link from "next/link";
import { tours } from "../../tours";

export default function AtlasMountainsPage() {
  const atlasTours = tours.filter(
    (tour) => tour.region === "Atlas Mountains"
  );

  return (
    <main style={{ background: "#faf9f6", color: "#292929" }}>
      <section
        style={{
          minHeight: "430px",
          padding: "100px 7%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          color: "white",
          backgroundImage:
            "linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.15)),url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=90)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p style={{ letterSpacing: "4px", fontWeight: "bold" }}>
          DISCOVER THE HIGH ATLAS
        </p>

        <h1 style={{ fontSize: "clamp(42px,7vw,72px)", maxWidth: "750px" }}>
          Atlas Mountains
          <br />
          Private Adventures
        </h1>

        <p style={{ fontSize: "18px", maxWidth: "600px", lineHeight: 1.8 }}>
          Discover spectacular mountain landscapes, authentic Berber
          villages and unforgettable private journeys in Morocco.
        </p>

        <Link href="/" style={{
          color: "white",
          textDecoration: "none",
          marginTop: "20px"
        }}>
          ← Back to Home
        </Link>
      </section>

      <section style={{
        maxWidth: "1250px",
        margin: "auto",
        padding: "70px 24px"
      }}>
        <div style={{ textAlign: "center", marginBottom: "45px" }}>
          <p style={{ color: "#a45b40", letterSpacing: "3px", fontWeight: "bold" }}>
            EXPLORE OUR EXPERIENCES
          </p>

          <h2 style={{ fontSize: "38px" }}>
            Mountain Tours & Treks
          </h2>

          <p style={{ color: "#777", lineHeight: 1.8 }}>
            Choose your adventure and discover the beauty of the High Atlas.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "28px"
        }}>
          {atlasTours.map((tour) => (
            <article key={tour.slug} style={{
              background: "white",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 5px 25px rgba(0,0,0,.07)"
            }}>
              <div style={{ position: "relative" }}>
                <img
                  src={tour.image}
                  alt={tour.title}
                  style={{
                    width: "100%",
                    height: "240px",
                    objectFit: "cover"
                  }}
                />
                <span style={{
                  position: "absolute",
                  bottom: "14px",
                  left: "14px",
                  background: "white",
                  color: "#333",
                  padding: "8px 13px",
                  borderRadius: "30px",
                  fontSize: "13px"
                }}>
                  🕒 {tour.duration}
                </span>
              </div>

              <div style={{ padding: "24px" }}>
                <p style={{
                  color: "#a45b40",
                  fontSize: "13px",
                  fontWeight: "bold"
                }}>
                  📍 {tour.location}
                </p>

                <h3 style={{ fontSize: "23px", margin: "12px 0" }}>
                  {tour.title}
                </h3>

                <p style={{
                  color: "#777",
                  lineHeight: 1.7,
                  minHeight: "75px"
                }}>
                  {tour.description}
                </p>

                <div style={{
                  borderTop: "1px solid #eee",
                  paddingTop: "18px",
                  marginTop: "15px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <span style={{ fontSize: "13px", color: "#777" }}>
                    Private Experience
                  </span>

                  <Link
                    href={`/tours/${tour.slug}`}
                    style={{
                      background: "#a45b40",
                      color: "white",
                      padding: "12px 17px",
                      borderRadius: "7px",
                      textDecoration: "none",
                      fontSize: "14px",
                      fontWeight: "bold"
                    }}
                  >
                    View Tour →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{
        background: "#282820",
        color: "white",
        textAlign: "center",
        padding: "65px 24px"
      }}>
        <h2 style={{ fontSize: "32px" }}>
          Your Atlas Adventure Starts Here
        </h2>

        <p style={{ color: "#ddd", lineHeight: 1.8 }}>
          Contact our team to plan your private mountain experience.
        </p>

        <a
          href="https://wa.me/212673785934"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            marginTop: "15px",
            padding: "15px 25px",
            background: "#25D366",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Plan Your Trip on WhatsApp
        </a>
      </section>
    </main>
  );
}
