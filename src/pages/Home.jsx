import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import EventCard from "../components/EventCard";
import sampleEvents from "../data/sampleEvents";
import { KEYS, isUpcoming, countFor, byDate } from "../utils";

export default function Home() {
  const [events] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations] = useLocalStorage(KEYS.registrations, []);
  const upcoming = events.filter(isUpcoming).sort(byDate).slice(0, 3);

  return (
    <div>
      <section className="py-6">
        <h1 className="font-display text-3xl md:text-5xl font-bold max-w-2xl">
          Find a campus event and reserve your seat.
        </h1>
        <p className="mt-4 max-w-xl text-lg">
          Browse workshops, fests, sports and seminars, register in a minute, and keep track of everything you signed up for.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/events" className="btn btn-primary">Browse all events</Link>
          <Link to="/my-registrations" className="btn btn-outline">My registrations</Link>
        </div>
      </section>

      <h2 className="font-display text-2xl font-bold mt-8 mb-4">Upcoming events</h2>
      {upcoming.length === 0 ? (
        <p>No upcoming events right now. Check back soon.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((e) => (
            <EventCard key={e.id} event={e} registered={countFor(registrations, e.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
