import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import sampleEvents from "../data/sampleEvents";
import { KEYS, formatDate, isUpcoming, byDate } from "../utils";

export default function StudentDashboard() {
  const [events] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations] = useLocalStorage(KEYS.registrations, []);
  const [student] = useLocalStorage(KEYS.student, { name: "", email: "" });

  const upcoming = events.filter(isUpcoming).sort(byDate);
  const mine = registrations.filter((r) => r.email === student.email);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-1">Student dashboard</h1>
      <p className="mb-6">{student.name ? `Welcome back, ${student.name}.` : "Register for an event to see your own details here."}</p>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <div className="card"><p className="text-3xl font-bold">{events.length}</p><p>Total events</p></div>
        <div className="card"><p className="text-3xl font-bold">{upcoming.length}</p><p>Upcoming events</p></div>
        <div className="card"><p className="text-3xl font-bold">{mine.length}</p><p>Your registrations</p></div>
      </div>

      <h2 className="font-display text-xl font-bold mb-3">Next events</h2>
      <ul className="card divide-y divide-slate-200">
        {upcoming.slice(0, 4).map((e) => (
          <li key={e.id} className="py-2 flex justify-between gap-3">
            <span>{e.title} <span className="text-sm text-slate-600">({formatDate(e.date)})</span></span>
            <Link to={`/events/${e.id}`} className="underline">Details</Link>
          </li>
        ))}
        {upcoming.length === 0 && <li>No upcoming events.</li>}
      </ul>
    </div>
  );
}
