"use client";
import Link from "next/link";

const categories = [
  {
    number: "01",
    title: "Atlas Mountains",
    subtitle: "Beyond the ordinary",
    description:
      "Discover spectacular mountain landscapes, authentic Berber villages, hidden valleys and unforgettable trekking adventures.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    link: "/regions/atlas-mountains",
  },
  {
    number: "02",
    title: "Sahara Desert",
    subtitle: "Feel the magic of the desert",
    description:
      "Experience golden dunes, camel journeys, beautiful sunsets and magical nights beneath the stars.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35",
    link: "/regions/sahara-desert",
  },
  {
    number: "03",
    title: "Marrakech Day Trips",
    subtitle: "Explore beyond the city",
    description:
      "Escape the city and discover waterfalls, coastal towns, mountain villages and the Agafay Desert.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70",
    link: "/regions/marrakech-day-trips",
  },
];

export default function HomePage() {
  return (
    <main>
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; font-family: Arial, sans-serif; color: #20231f; }
        a { text-decoration: none; }
        .nav {
          height: 82px; padding: 0 7%;
          display: flex; align-items: center;
          justify-content: space-between;
          background: #fff;
        }
        .logo { font-size: 22px; font-weight: 900; letter-spacing: -1px; }
        .logo span { color: #bd7545; }
        .navlinks { display: flex; gap: 30px; align-items: center; font-size: 14px; }
        .navlinks a { color: #333; }
        .navbutton {
          background: #bd7545; color: white !important;
          padding: 13px 22px; border-radius: 30px;
        }
        .hero {
          min-height: 680px; padding: 100px 8%;
          display: flex; align-items: center; color: white;
          background:
            linear-gradient(90deg, rgba(12,20,17,.82), rgba(12,20,17,.12)),
            url("https://images.unsplash.com/photo-1539020140153-e479b8c22e70");
          background-size: cover; background-position: center;
        }
        .heroContent { max-width: 720px; }
        .eyebrow {
          color: #e7b48d; letter-spacing: 4px;
          text-transform: uppercase; font-size: 12px; font-weight: bold;
        }
        .hero h1 {
          font-size: clamp(48px, 7vw, 86px);
          line-height: 1.04; margin: 22px 0;
          letter-spacing: -3px;
        }
        .hero p { max-width: 580px; font-size: 18px; line-height: 1.8; color: #eee; }
        .primary {
          display: inline-block; margin-top: 25px;
          padding: 17px 30px; border-radius: 40px;
          background: #bd7545; color: white; font-weight: bold;
        }
        .section { padding: 100px 7%; }
        .sectionHead { max-width: 700px; margin-bottom: 45px; }
        .sectionHead h2 { font-size: clamp(34px, 5vw, 52px); margin: 15px 0; }
        .sectionHead p { color: #777; line-height: 1.8; }
        .categories {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
        }
        .category {
          position: relative; min-height: 490px; overflow: hidden;
          border-radius: 18px; color: white; display: flex;
          align-items: end; background-size: cover; background-position: center;
          transition: transform .3s;
        }
        .category:hover { transform: translateY(-8px); }
        .category:before {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(transparent 15%, rgba(0,0,0,.85));
        }
        .categoryContent { position: relative; padding: 30px; }
        .number { color: #e7b48d; font-size: 13px; letter-spacing: 3px; }
        .category h3 { font-size: 30px; margin: 12px 0; }
        .category p { color: #eee; line-height: 1.7; font-size: 14px; }
        .discover { display: inline-block; margin-top: 15px; font-weight: bold; color: #f2c39e; }
        .about {
          background: #f6f3ee; display: grid;
          grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
        }
        .aboutImage {
          width: 100%; height: 480px; object-fit: cover; border-radius: 18px;
        }
        .about h2 { font-size: 45px; line-height: 1.15; }
        .about p { color: #666; line-height: 1.9; }
        .cta {
          text-align: center; color: white; padding: 90px 20px;
          background: linear-gradient(rgba(15,25,20,.8),rgba(15,25,20,.8)),
          url("https://images.unsplash.com/photo-1509316785289-025f5b846b35") center/cover;
        }
        .cta h2 { font-size: clamp(32px, 5vw, 52px); }
        footer {
          background: #17221d; color: white;
          padding: 45px 7%; display: flex;
          justify-content: space-between; gap: 25px; flex-wrap: wrap;
        }
        footer p { color: #c5ccc7; line-height: 1.8; }
        .whatsapp {
          position: fixed; bottom: 24px; right: 24px; z-index: 10;
          background: #20a65a; color: white; border-radius: 40px;
          padding: 16px 22px; font-weight: bold;
          box-shadow: 0 5px 25px #0003;
        }
        @media(max-width: 800px) {
          .nav { padding: 0 5%; }
          .navlinks a:not(.navbutton) { display: none; }
          .hero { min-height: 590px; padding: 80px 7%; }
          .categories { grid-template-columns: 1fr; }
          .category { min-height: 430px; }
          .section { padding: 70px 6%; }
          .about { grid-template-columns: 1fr; gap: 25px; }
          .aboutImage { height: 320px; }
          .about h2 { font-size: 36px; }
        }
      `}</style>

      <header className="nav">
        <div className="logo">PLAN <span>TO MOROCCO</span></div>
        <nav className="navlinks">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About</a>
          <a href="#contact" className="navbutton">Contact Us</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="heroContent">
          <div className="eyebrow">Discover Morocco differently</div>
          <h1>Morocco is waiting. Your adventure starts here.</h1>
          <p>
            From the majestic Atlas Mountains to the golden Sahara Desert,
            discover authentic Morocco through unforgettable journeys
            and private experiences.
          </p>
          <a href="#destinations" className="primary">
            Explore Our Experiences →
          </a>
        </div>
      </section>

      <section className="section" id="destinations">
        <div className="sectionHead">
          <div className="eyebrow">Where would you like to go?</div>
          <h2>Discover the best of Morocco</h2>
          <p>
            Three incredible worlds. Countless unforgettable moments.
            Choose your next adventure.
          </p>
        </div>

        <div className="categories">
          {categories.map((item) => (
            <Link
              href={item.link}
              key={item.number}
              className="category"
              style={{ backgroundImage: `url("${item.image}")` }}
            >
              <div className="categoryContent">
                <div className="number">{item.number} / DESTINATION</div>
                <h3>{item.title}</h3>
                <strong>{item.subtitle}</strong>
                <p>{item.description}</p>
                <span className="discover">Discover More →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section about" id="about">
        <img
          className="aboutImage"
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
          alt="Morocco mountain landscape"
        />
        <div>
          <div className="eyebrow">The journey matters</div>
          <h2>Travel deeper. Experience the real Morocco.</h2>
          <p>
            Plan to Morocco brings together nature, culture and adventure.
            Discover beautiful places, meet local communities and enjoy
            memorable journeys designed around your travel plans.
          </p>
          <p>
            Whether you dream of mountain adventures, desert escapes or
            unforgettable day trips, your Moroccan experience starts here.
          </p>
          <a href="#destinations" className="primary">Find Your Journey →</a>
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="eyebrow">Your Morocco story begins here</div>
        <h2>Let's plan something unforgettable.</h2>
        <p>Tell us what you dream of discovering in Morocco.</p>
        <a
          href="https://wa.me/212673785934"
          target="_blank"
          rel="noreferrer"
          className="primary"
        >
          Plan Your Trip on WhatsApp
        </a>
      </section>

      <footer>
        <div>
          <div className="logo">PLAN <span>TO MOROCCO</span></div>
          <p>Discover Morocco. Experience more.</p>
        </div>
        <div>
          <strong>Contact</strong>
          <p>WhatsApp: +212 673-785934</p>
          <p>Email: info@plantomorocco.com</p>
        </div>
        <div>
          <strong>Explore</strong>
          <p>Atlas Mountains · Sahara Desert · Marrakech</p>
          <p>© {new Date().getFullYear()} Plan to Morocco</p>
        </div>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/212673785934"
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>
    </main>
  );
}
