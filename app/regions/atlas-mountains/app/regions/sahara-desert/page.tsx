import Link from "next/link";
import { tours } from "../../tours";

export default function SaharaDesertPage() {
  const desertTours = tours.filter(
    (tour) => tour.region === "Sahara Desert"
  );

  return (
    <main className="min-h-screen bg-white">
      <section
        className="relative flex min-h-[420px] items-center justify-center bg-cover bg-center px-6 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.55)),url('https://images.unsplash.com/photo-1509316785289-025f5b846b35')",
        }}
      >
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px]">
            Plan to Morocco
          </p>
          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            Sahara Desert Tours
          </h1>
          <p className="text-lg">
            Discover Morocco’s golden dunes, traditional Berber culture
            and unforgettable desert experiences.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full border border-white px-7 py-3 font-semibold hover:bg-white hover:text-black"
          >
            Back to Home
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="mb-2 font-semibold uppercase tracking-widest text-orange-600">
            Explore Morocco
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Our Sahara Desert Experiences
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Choose your desert adventure and explore the beauty of
            southern Morocco.
          </p>
        </div>

        {desertTours.length === 0 ? (
          <p className="text-center text-gray-600">
            Desert tours will be available soon.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {desertTours.map((tour) => (
              <article
                key={tour.slug}
                className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <p className="mb-2 text-sm font-semibold text-orange-600">
                    {tour.duration}
                  </p>

                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {tour.title}
                  </h3>

                  <p className="mb-5 text-sm leading-6 text-gray-600">
                    {tour.description}
                  </p>

                  <div className="mb-5 text-sm text-gray-500">
                    📍 {tour.location}
                  </div>

                  <Link
                    href={`/tours/${tour.slug}`}
                    className="block rounded-full bg-orange-600 px-6 py-3 text-center font-semibold text-white hover:bg-orange-700"
                  >
                    View Tour →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-orange-50 px-6 py-14 text-center">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">
          Ready for Your Desert Adventure?
        </h2>
        <p className="mb-7 text-gray-600">
          Contact us to plan your private Sahara Desert experience.
        </p>
        <a
          href="https://wa.me/212673785934?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20Sahara%20Desert%20tours."
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded-full bg-green-600 px-8 py-4 font-semibold text-white hover:bg-green-700"
        >
          Book on WhatsApp
        </a>
      </section>
    </main>
  );
}
