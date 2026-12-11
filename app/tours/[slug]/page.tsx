import { notFound } from "next/navigation";
import { tours, whatsappNumber } from "../../tours";

export function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug,
  }));
}

export default async function TourDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);

  if (!tour) {
    notFound();
  }

  const message = encodeURIComponent(
    `Hello Plan to Morocco, I am interested in booking: ${tour.title}. Please send me more information.`
  );

  return (
    <main>
      <section
        style={{
          minHeight: "420px",
          padding: "100px 24px",
          color: "white",
          backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.65)), url(${tour.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "auto" }}>
          <p>{tour.region}</p>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>
            {tour.title}
          </h1>
          <p>{tour.description}</p>
          <p>📍 {tour.location}　|　🕒 {tour.duration}</p>
          <h3>{tour.price}</h3>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            style={{
              display: "inline-block",
              padding: "15px 25px",
              background: "#25D366",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Book on WhatsApp
          </a>
        </div>
      </section>

      <section style={{ maxWidth: "1100px", margin: "50px auto", padding: "0 24px" }}>
        <h2>✨ Tour Highlights</h2>
        <ul>
          {tour.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>🗺️ Itinerary</h2>
        {tour.itinerary.map((day, index) => (
          <div
            key={index}
            style={{
              padding: "18px",
              marginBottom: "12px",
              border: "1px solid #ddd",
              borderRadius: "10px",
            }}
          >
            <p>{day}</p>
          </div>
        ))}

        <h2>📩 Plan Your Trip</h2>
        <p>Contact our team for availability, prices and more details.</p>
        <a href={`https://wa.me/${whatsappNumber}?text=${message}`}>
          Contact us on WhatsApp
        </a>
        <p>
          Email: <a href="mailto:info@plantomorocco.com">info@plantomorocco.com</a>
        </p>
      </section>
    </main>
  );
}
