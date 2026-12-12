import { notFound } from "next/navigation";
import { tours, whatsappNumber } from "../../tours";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export default function TourDetails({
  params,
}: {
  params: { slug: string };
}) {
  const tour = tours.find((item) => item.slug === params.slug);

  if (!tour) notFound();

  const gallery = [
    tour.image,
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  ];

  const bookingLink = (people: number) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Hello! I am interested in ${tour.title}. We are ${people} traveller(s). Please send me your price and availability.`
    )}`;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* PHOTO GALLERY */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="grid h-[420px] grid-cols-1 gap-3 overflow-hidden rounded-2xl md:grid-cols-2">
          <img
            src={gallery[0]}
            alt={tour.title}
            className="h-full w-full object-cover"
          />
          <div className="hidden grid-cols-2 grid-rows-2 gap-3 md:grid">
            {gallery.slice(1).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${tour.title} photo ${index + 2}`}
                className="h-full w-full object-cover"
              />
            ))}
            <div className="flex items-center justify-center bg-orange-100 text-center font-semibold text-orange-800">
              Discover Morocco
            </div>
          </div>
        </div>
      </section>

      {/* TITLE AND TOUR INFORMATION */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <p className="mb-2 font-semibold text-orange-600">
          {tour.region} / Morocco
        </p>

        <h1 className="text-3xl font-bold md:text-4xl">
          {tour.title}
        </h1>

        <p className="mt-4 max-w-3xl leading-7 text-gray-600">
          {tour.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["⏱", "Duration", tour.duration],
            ["🌙", "Nights", "Confirm with us"],
            ["🚙", "Tour type", "Private tour"],
            ["🕘", "Departure", "Time on request"],
          ].map(([icon, label, value]) => (
            <div key={label} className="rounded-xl border bg-white p-4">
              <div className="text-xl">{icon}</div>
              <p className="mt-2 text-sm text-gray-500">{label}</p>
              <p className="font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 lg:grid-cols-[1fr_340px]">

        {/* MAIN CONTENT */}
        <div className="space-y-8">

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">
              About This Experience
            </h2>
            <p className="leading-8 text-gray-600">
              {tour.description}
            </p>
            <p className="mt-4 leading-8 text-gray-600">
              Discover the landscapes, local culture and unique
              experiences of Morocco on this private journey.
              Contact us to personalize your experience and confirm
              the details before booking.
            </p>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-2xl font-bold">
              Tour Highlights
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {tour.highlights.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <span className="text-xl text-orange-600">✓</span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold">
              Itinerary
            </h2>
            <div className="space-y-5">
              {tour.itinerary.map((day, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold">Day {index + 1}</h3>
                    <p className="mt-1 leading-7 text-gray-600">
                      {day}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-2xl font-bold">
              What's Included
            </h2>
            <p className="leading-7 text-gray-600">
              The included services depend on the selected itinerary
              and travel arrangements. Contact us for the exact list
              before confirming your booking.
            </p>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-2xl font-bold">
              What's Not Included
            </h2>
            <p className="leading-7 text-gray-600">
              Any services not specified in your confirmed booking
              quotation are not included. We will clarify all
              additional costs before your trip.
            </p>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-2xl font-bold">
              Location
            </h2>
            <p className="text-gray-600">{tour.location}</p>
          </section>
        </div>

        {/* BOOKING AND PRICE PANEL */}
        <aside className="h-fit rounded-2xl border bg-white p-6 shadow-sm lg:sticky lg:top-6">
          <p className="text-sm text-gray-500">Private tour</p>
          <h2 className="mt-1 text-2xl font-bold">
            Request Your Price
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            The price per person depends on the number of travellers.
            Choose your party size to request a quotation.
          </p>

          <div className="mt-6 space-y-3">
            {[1, 2, 3, 4, 5, 6].map((people) => (
              <a
                key={people}
                href={bookingLink(people)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border p-4 transition hover:border-orange-500 hover:bg-orange-50"
              >
                <span className="font-semibold">
                  {people} {people === 1 ? "traveller" : "travellers"}
                </span>
                <span className="text-sm font-semibold text-orange-700">
                  Get Price →
                </span>
              </a>
            ))}
          </div>

          <a
            href={bookingLink(2)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 block rounded-xl bg-green-600 p-4 text-center font-bold text-white hover:bg-green-700"
          >
            Book on WhatsApp
          </a>

          <p className="mt-4 text-center text-xs text-gray-500">
            No payment required to request a quotation.
          </p>
        </aside>
      </div>

      {/* FLOATING WHATSAPP */}
      <a
        href={bookingLink(2)}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-5 z-50 rounded-full bg-green-600 px-5 py-4 font-bold text-white shadow-xl"
      >
        WhatsApp
      </a>
    </main>
  );
}
