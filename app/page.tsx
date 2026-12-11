const tours = [
  {
    title: "Atlas Mountains",
    text: "Explore Berber villages, mountain valleys and the High Atlas.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Sahara Desert",
    text: "Discover golden dunes and unforgettable desert experiences.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Marrakech Day Trips",
    text: "Discover waterfalls, valleys and Moroccan culture.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=85",
  },
];

const team = [
  {
    role: "Founder & Travel Planner",
    text: "Planning memorable private journeys across Morocco.",
  },
  {
    role: "Local Mountain Guides",
    text: "Sharing local knowledge and authentic mountain experiences.",
  },
  {
    role: "Professional Drivers",
    text: "Providing comfortable and reliable journeys.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <nav className="nav">
          <a className="logo" href="#">PLAN TO MOROCCO</a>
          <div>
            <a href="#tours">Tours</a>
            <a href="#about">About</a>
            <a href="#team">Our Team</a>
            <a className="navButton" href="#contact">Contact us</a>
          </div>
        </nav>

        <div className="heroContent">
          <p className="eyebrow">YOUR MOROCCO JOURNEY STARTS HERE</p>
          <h1>Discover Morocco.<br /><em>Travel your way.</em></h1>
          <p className="intro">
            Private tours, mountain escapes and desert adventures designed around your journey.
          </p>
          <a className="button" href="#tours">Explore our tours</a>
        </div>
        <div className="heroNote">
          PRIVATE EXPERIENCES · LOCAL KNOWLEDGE · UNFORGETTABLE MOMENTS
        </div>
      </section>

      <section className="section" id="tours">
        <p className="eyebrow dark">EXPLORE MOROCCO</p>
        <h2>Find your next adventure</h2>
        <p className="sectionIntro">
          From the Atlas Mountains to the Sahara Desert, discover experiences made for you.
        </p>
        <div className="cards">
          {tours.map((tour) => (
            <article className="tourCard" key={tour.title}>
              <img src={tour.image} alt={tour.title} />
              <div>
                <h3>{tour.title}</h3>
                <p>{tour.text}</p>
                <a href="#contact">Discover more →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <p className="eyebrow">TRAVEL WITH LOCAL KNOWLEDGE</p>
          <h2>More than a trip.<br />A Moroccan experience.</h2>
          <p>
            Plan to Morocco helps you discover the country through thoughtfully planned private journeys, local experiences and memorable landscapes.
          </p>
        </div>
      </section>

      <section className="section" id="team">
        <p className="eyebrow dark">THE PEOPLE BEHIND YOUR JOURNEY</p>
        <h2>Meet Our Team</h2>
        <p className="sectionIntro">
          A local team dedicated to making your Moroccan journey comfortable and memorable.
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
        <h2>Ready to explore Morocco?</h2>
        <p>Tell us what you have in mind. We’ll help you plan your journey.</p>
        <a className="button" href="https://wa.me/" target="_blank" rel="noreferrer">
          Contact us on WhatsApp
        </a>
        <small>WhatsApp contact details will be configured before launch.</small>
      </section>

      <footer>
        © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
      </footer>
    </main>
  );
}
