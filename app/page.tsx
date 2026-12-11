
const categories = [
  {
    title: "Atlas Mountains",
    text: "Explore Berber villages, mountain valleys and the High Atlas.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    link: "/regions/atlas-mountains",
  },
  {
    title: "Sahara Desert",
    text: "Discover golden dunes and unforgettable desert experiences.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
    link: "/regions/sahara-desert",
  },
  {
    title: "Marrakech Day Trips",
    text: "Discover waterfalls, valleys and Moroccan culture.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=85",
    link: "/regions/marrakech-day-trips",
  },
];

const team = [
  {
    role: "Travel Planning",
    text: "Helping you plan memorable private journeys across Morocco.",
  },
  {
    role: "Local Guides",
    text: "Discovering Morocco with local knowledge and authentic experiences.",
  },
  {
    role: "Professional Drivers",
    text: "Comfortable and reliable transport for your journey.",
  },
];

const whatsapp = "212673785934";
const whatsappLink = `https://wa.me/${whatsapp}`;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <nav className="nav">
          <a className="logo" href="/">PLAN TO MOROCCO</a>
          <div>
            <a href="#tours">Tours</a>
            <a href="#about">About</a>
            <a href="#team">Our Team</a>
            <a className="navButton" href="#contact">Contact us</a>
          </div>
        </nav>

        <div className="heroContent">
          <p className="eyebrow">YOUR MOROCCO JOURNEY STARTS HERE</p>
          <h1>
            Discover Morocco.
            <br />
            <em>Travel your way.</em>
          </h1>
          <p className="intro">
            Private tours, mountain escapes and desert adventures
            designed around your journey.
          </p>
          <a className="button" href="#tours">Explore our tours</a>
        </div>

        <div className="heroNote">
          PRIVATE EXPERIENCES · LOCAL KNOWLEDGE · UNFORGETTABLE MOMENTS
        </div>
      </section>

      <section className="section" id="tours">
        <p className="eyebrow dark">EXPLORE MOROCCO</p>
        <h2>Find Your Next Adventure</h2>
        <p className="sectionIntro">
          Choose your destination and discover our private tours across Morocco.
        </p>

        <div className="cards">
          {categories.map((category) => (
            <article className="tourCard" key={category.title}>
              <img src={category.image} alt={category.title} />
              <div>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
                <a href={category.link}>Discover More →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <p className="eyebrow">TRAVEL WITH LOCAL KNOWLEDGE</p>
          <h2>More Than a Trip.<br />A Moroccan Experience.</h2>
          <p>
            Plan to Morocco helps you discover the country through
            thoughtfully planned private journeys, local experiences
            and unforgettable landscapes.
          </p>
          <a className="button" href={whatsappLink} target="_blank" rel="noreferrer">
            Plan Your Journey
          </a>
        </div>
      </section>

      <section className="section" id="team">
        <p className="eyebrow dark">THE PEOPLE BEHIND YOUR JOURNEY</p>
        <h2>Meet Our Team</h2>
        <p className="sectionIntro">
          A local team dedicated to making your Moroccan journey
          comfortable and memorable.
        </p>
        <div className="cards">
          {team.map((member) => (
            <article className="tourCard" key={member.role}>
              <div>
                <h3>{member.role}</h3>
                <p>{member.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow dark">LET'S PLAN YOUR TRIP</p>
        <h2>Ready to Explore Morocco?</h2>
        <p>
          Tell us what you have in mind. Our team will help you plan your journey.
        </p>
        <a className="button" href={whatsappLink} target="_blank" rel="noreferrer">
          Contact Us on WhatsApp
        </a>
        <p>
          <a href="tel:+212673785934">+212 673 785934</a>
        </p>
        <p>
          <a href="mailto:info@plantomorocco.com">
            info@plantomorocco.com
          </a>
        </p>
      </section>

      <footer>
        © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        style={{
          position: "fixed",
          right: "20px",
          bottom: "20px",
          zIndex: 9999,
          backgroundColor: "#25D366",
          color: "#ffffff",
          padding: "14px 20px",
          borderRadius: "50px",
          textDecoration: "none",
          fontWeight: "bold",
          boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
        }}
      >
        WhatsApp
      </a>
    </main>
  );
}
