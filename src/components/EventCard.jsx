import { Link } from "react-router-dom";
import { formatDate } from "../utils";

export default function EventCard({ event, registered }) {
  const seatsLeft = event.seats - registered;

  return (
    <div className="card flex flex-col">
      <span className="text-sm font-semibold text-crimson">{event.category}</span>
      <h3 className="font-display text-xl font-bold mt-1">{event.title}</h3>
      <p className="text-sm mt-3">{formatDate(event.date)}, {event.time}</p>
      <p className="text-sm">{event.venue}</p>
      <p className="text-sm mt-2 text-slate-600">
        {seatsLeft > 0 ? `${seatsLeft} seats left` : "Event is full"}
      </p>
      <div className="mt-auto pt-5">
        <Link to={`/events/${event.id}`} className="btn btn-outline block">
          View details
        </Link>
      </div>
    </div>
  );
}
