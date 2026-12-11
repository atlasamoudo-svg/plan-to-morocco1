
const categories = [
  {
    title: "Atlas Mountains",
    text: "Explore Berber villages, mountain valleys and the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    link: "#atlas-tours",
  },
  {
    title: "Sahara Desert",
    text: "Discover golden dunes and unforgettable desert experiences.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85",
    link: "#sahara-tours",
  },
  {
    title: "Marrakech Day Trips",
    text: "Discover waterfalls, valleys and Moroccan culture.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=85",
    link: "#day-trips",
  },
];

const atlasTours = [
  {
    title: "Imlil & Berber Villages",
    text: "Discover traditional mountain villages and local Berber culture.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Mount Toubkal Trek",
    text: "Experience an unforgettable adventure in the High Atlas Mountains.",
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Azzaden Valley Trek",
    text: "Explore beautiful valleys, mountain paths and authentic villages.",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Ourika Valley",
    text: "Enjoy mountain landscapes, rivers and traditional villages.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "3 Days Atlas Mountains Trek",
    text: "Discover the High Atlas through a multi-day mountain adventure.",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=800&q=85",
  },
];

const saharaTours = [
  {
    title: "3 Days Marrakech to Merzouga",
    text: "Travel through the Atlas Mountains and discover the Sahara dunes.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "4 Days Sahara Desert Tour",
    text: "Enjoy desert landscapes, traditional villages and a night in the desert.",
    image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "5 Days Morocco Desert Tour",
    text: "Discover Morocco's landscapes on a longer private desert journey.",
    image: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=800&q=85",
  },
];

const dayTrips = [
  {
    title: "Ouzoud Waterfalls",
    text: "Discover impressive waterfalls and beautiful natural scenery.",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Essaouira Day Trip",
    text: "Explore the coastal city, its historic medina and Atlantic views.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Agafay Desert",
    text: "Enjoy desert landscapes and unforgettable experiences near Marrakech.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Ourika Valley Day Trip",
    text: "Discover the Ourika Valley and the foothills of the Atlas Mountains.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=85",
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

function TourSection({
  id,
  title,
  description,
  tours,
}: {
  id: string;
  title: string;
  description: string;
  tours: { title: string; text: string; image: string }[];
}) {
  return (
    <section className="section" id={id}>
      <p className="eyebrow dark">DISCOVER MOROCCO</p>
      <h2>{title}</h2>
      <p className="sectionIntro">{description}</p>

      <div className="cards">
        {tours.map((tour) => (
          <article className="tourCard" key={tour.title}>
            <img src={tour.image} alt={tour.title} />
            <div>
              <h3>{tour.title}</h3>
              <p>{tour.text}</p>
              <a href="#contact">Ask about this tour →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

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
          Choose your destination and discover our private tours across Morocco.
        </p>

        <div className="cards">
          {categories.map((category) => (
            <article className="tourCard" key={category.title}>
              <img src={category.image} alt={category.title} />
              <div>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
                <a href={category.link}>Discover more →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TourSection
        id="atlas-tours"
        title="Atlas Mountains Tours"
        description="Explore the High Atlas Mountains with our private mountain adventures."
        tours={atlasTours}
      />

      <TourSection
        id="sahara-tours"
        title="Sahara Desert Tours"
        description="Discover the magic of Morocco's desert on a private journey."
        tours={saharaTours}
      />

      <TourSection
        id="day-trips"
        title="Marrakech Day Trips"
        description="Explore beautiful destinations and unforgettable places around Marrakech."
        tours={dayTrips}
      />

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
