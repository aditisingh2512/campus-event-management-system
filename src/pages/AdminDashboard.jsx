import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import sampleEvents from "../data/sampleEvents";
import { KEYS, formatDate, isUpcoming, countFor, byDate } from "../utils";

export default function AdminDashboard() {
  const [events, setEvents] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations, setRegistrations] = useLocalStorage(KEYS.registrations, []);

  const handleDelete = (event) => {
    if (window.confirm(`Delete "${event.title}" and its registrations?`)) {
      setEvents(events.filter((e) => e.id !== event.id));
      setRegistrations(registrations.filter((r) => r.eventId !== event.id));
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h1 className="font-display text-3xl font-bold">Admin dashboard</h1>
        <Link to="/admin/events/new" className="btn btn-primary">Add event</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <div className="card"><p className="text-3xl font-bold">{events.length}</p><p>Total events</p></div>
        <div className="card"><p className="text-3xl font-bold">{events.filter(isUpcoming).length}</p><p>Upcoming events</p></div>
        <div className="card"><p className="text-3xl font-bold">{registrations.length}</p><p>Total registrations</p></div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-300">
              <th className="py-2 pr-3">Event</th>
              <th className="pr-3">Date</th>
              <th className="pr-3">Registered</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...events].sort(byDate).map((e) => (
              <tr key={e.id} className="border-b border-slate-100">
                <td className="py-2 pr-3">{e.title}</td>
                <td className="pr-3 whitespace-nowrap">{formatDate(e.date)}</td>
                <td className="pr-3">{countFor(registrations, e.id)} / {e.seats}</td>
                <td className="whitespace-nowrap">
                  <Link to={`/admin/events/${e.id}/edit`} className="underline mr-4">Edit</Link>
                  <button onClick={() => handleDelete(e)} className="underline text-crimson cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {events.length === 0 && <p className="py-3">No events yet. Use "Add event" to create one.</p>}
      </div>
    </div>
  );
}
