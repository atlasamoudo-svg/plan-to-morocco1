import Link from "next/link";
import { notFound } from "next/navigation";
import { tours, whatsappNumber } from "../../tours";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export default async function TourDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);

  if (!tour) notFound();

  const bookingLink = (people: number) => {
    const message = encodeURIComponent(
      `Hello Plan to Morocco! I am interested in ${tour.title} for ${people} ${people === 1 ? "person" : "people"}. Please send me the price per person and availability.`
    );

    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  const gallery = [
    tour.image,
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
  ];

  return (
    <main style={{ background: "#fff", color: "#252525" }}>
      <nav style={{
        padding: "22px 6%",
        borderBottom: "1px solid #eee",
        display: "flex",
        justifyContent: "space-between"
      }}>
        <Link href="/" style={{ color: "#9a563c", textDecoration: "none", fontWeight: "bold" }}>
          PLAN TO MOROCCO
        </Link>
        <Link href="/regions/atlas-mountains" style={{ color: "#555", textDecoration: "none" }}>
          Explore Tours
        </Link>
      </nav>

      <section style={{ maxWidth: "1200px", margin: "auto", padding: "45px 6% 25px" }}>
        <p style={{ color: "#a45b40", letterSpacing: "2px", fontWeight: "bold" }}>
          {tour.region.toUpperCase()}
        </p>

        <h1 style={{ fontSize: "clamp(34px,5vw,58px)", margin: "12px 0" }}>
          {tour.title}
        </h1>

        <p style={{ color: "#666", fontSize: "17px", lineHeight: 1.7 }}>
          {tour.description}
        </p>

        <p style={{ color: "#777" }}>
          📍 {tour.location}　 ·　 🕒 {tour.duration}　 ·　 ✨ Private Experience
        </p>
      </section>

      <section style={{
        maxWidth: "1200px",
        margin: "auto",
        padding: "0 6%",
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "12px"
      }}>
        <img
          src={gallery[0]}
          alt={tour.title}
          style={{ width: "100%", height: "410px", objectFit: "cover", borderRadius: "14px" }}
        />

        <div style={{ display: "grid", gap: "12px" }}>
          {gallery.slice(1).map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`${tour.title} view ${index + 2}`}
              style={{ width: "100%", height: "199px", objectFit: "cover", borderRadius: "14px" }}
            />
          ))}
        </div>
      </section>

      <section style={{
        maxWidth: "1200px",
        margin: "auto",
        padding: "55px 6%",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.5fr) minmax(280px, .8fr)",
        gap: "45px",
        alignItems: "start"
      }}>
        <div>
          <h2 style={{ fontSize: "30px" }}>About This Experience</h2>
          <p style={{ lineHeight: 1.9, color: "#666" }}>
            {tour.description}
          </p>

          <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "30px 0" }} />

          <h2>✨ Tour Highlights</h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "12px"
          }}>
            {tour.highlights.map((item) => (
              <div key={item} style={{
                background: "#f8f5f1",
                padding: "18px",
                borderRadius: "10px"
              }}>
                ✓ {item}
              </div>
            ))}
          </div>

          <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "35px 0" }} />

          <h2>🗺️ Tour Itinerary</h2>
          <p style={{ color: "#777" }}>Discover your journey step by step.</p>

          {tour.itinerary.map((day, index) => (
            <div key={index} style={{
              display: "flex",
              gap: "18px",
              padding: "20px",
              border: "1px solid #eee",
              borderRadius: "12px",
              marginBottom: "14px"
            }}>
              <div style={{
                background: "#a45b40",
                color: "white",
                borderRadius: "50%",
                width: "38px",
                height: "38px",
                minWidth: "38px",
                display: "grid",
                placeItems: "center"
              }}>
                {index + 1}
              </div>
              <p style={{ margin: 0, lineHeight: 1.7 }}>{day}</p>
            </div>
          ))}

          <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "35px 0" }} />

          <h2>🌍 Your Private Journey</h2>
          <p style={{ color: "#666", lineHeight: 1.8 }}>
            Travel at your own pace with a journey planned around your
            interests. Contact our team to confirm the itinerary,
            services and availability.
          </p>
        </div>

        <aside style={{
          border: "1px solid #eee",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "0 5px 25px rgba(0,0,0,.06)"
        }}>
          <p style={{ color: "#a45b40", fontWeight: "bold" }}>
            PLAN YOUR EXPERIENCE
          </p>

          <h2 style={{ fontSize: "25px" }}>Choose Your Group Size</h2>

          <p style={{ color: "#777", fontSize: "14px" }}>
            Ask us for the price per person based on the number of travellers.
          </p>

          {[1, 2, 3, 4, 5, 6].map((people) => (
            <div key={people} style={{
              padding: "15px 0",
              borderBottom: "1px solid #eee",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px"
            }}>
              <div>
                <strong>{people} {people === 1 ? "Person" : "People"}</strong>
                <p style={{ margin: "5px 0 0", color: "#888", fontSize: "13px" }}>
                  Price per person on request
                </p>
              </div>

              <a
                href={bookingLink(people)}
                target="_blank"
                rel="noreferrer"
                style={{
                  background: "#a45b40",
                  color: "white",
                  padding: "10px 13px",
                  borderRadius: "7px",
                  textDecoration: "none",
                  fontSize: "13px",
                  whiteSpace: "nowrap"
                }}
              >
                Get Price
              </a>
            </div>
          ))}

          <p style={{ color: "#888", fontSize: "13px", marginTop: "18px" }}>
            For 7 or more people, please contact our team.
          </p>

          <a
            href={bookingLink(2)}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "block",
              textAlign: "center",
              background: "#25D366",
              color: "white",
              padding: "15px",
              borderRadius: "9px",
              textDecoration: "none",
              fontWeight: "bold",
              marginTop: "20px"
            }}
          >
            Book on WhatsApp
          </a>

          <p style={{ textAlign: "center", color: "#888", fontSize: "13px" }}>
            No payment required to request information.
          </p>
        </aside>
      </section>

      <footer style={{
        background: "#242424",
        color: "white",
        padding: "35px 6%",
        textAlign: "center"
      }}>
        <h3>Plan to Morocco</h3>
        <p>Private journeys. Authentic experiences.</p>
        <a href="mailto:info@plantomorocco.com" style={{ color: "white" }}>
          info@plantomorocco.com
        </a>
      </footer>

      <a
        href={bookingLink(2)}
        target="_blank"
        rel="noreferrer"
        style={{
          position: "fixed",
          right: "20px",
          bottom: "20px",
          background: "#25D366",
          color: "white",
          padding: "14px 20px",
          borderRadius: "50px",
          textDecoration: "none",
          fontWeight: "bold",
          zIndex: 9999
        }}
      >
        WhatsApp
      </a>
    </main>
  );
}
