import { Link, useParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import sampleEvents from "../data/sampleEvents";
import { KEYS, formatDate, countFor, isUpcoming } from "../utils";

export default function EventDetails() {
  const { id } = useParams();
  const [events] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations] = useLocalStorage(KEYS.registrations, []);

  const event = events.find((e) => String(e.id) === id);
  if (!event) return <p>This event was not found. <Link to="/events" className="underline">Back to all events</Link></p>;

  const seatsLeft = event.seats - countFor(registrations, event.id);
  const canRegister = seatsLeft > 0 && isUpcoming(event);

  return (
    <div className="card max-w-2xl">
      <span className="text-sm font-semibold text-crimson">{event.category}</span>
      <h1 className="font-display text-3xl font-bold mt-1">{event.title}</h1>
      <dl className="mt-4 grid grid-cols-[6rem_1fr] gap-y-1">
        <dt className="font-semibold">Date</dt><dd>{formatDate(event.date)}</dd>
        <dt className="font-semibold">Time</dt><dd>{event.time}</dd>
        <dt className="font-semibold">Venue</dt><dd>{event.venue}</dd>
        <dt className="font-semibold">Seats</dt><dd>{seatsLeft} of {event.seats} left</dd>
      </dl>
      <p className="mt-4">{event.description}</p>
      <div className="mt-6 flex gap-3">
        {canRegister ? (
          <Link to={`/events/${event.id}/register`} className="btn btn-primary">Register now</Link>
        ) : (
          <button className="btn btn-primary" disabled>
            {isUpcoming(event) ? "Event is full" : "Event has ended"}
          </button>
        )}
        <Link to="/events" className="btn btn-outline">Back</Link>
      </div>
    </div>
  );
}
