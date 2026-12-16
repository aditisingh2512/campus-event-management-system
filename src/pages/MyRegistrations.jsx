import { useState } from "react";
import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import sampleEvents from "../data/sampleEvents";
import { KEYS, formatDate } from "../utils";

export default function MyRegistrations() {
  const [events] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations, setRegistrations] = useLocalStorage(KEYS.registrations, []);
  const [student] = useLocalStorage(KEYS.student, { name: "", email: "" });
  const [email, setEmail] = useState(student.email);

  const mine = registrations.filter((r) => r.email === email.trim().toLowerCase());

  const cancel = (regId) => {
    if (window.confirm("Cancel this registration?")) {
      setRegistrations(registrations.filter((r) => r.id !== regId));
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-4">My registrations</h1>
      <input
        className="input max-w-md mb-6"
        type="email"
        placeholder="Enter the email you registered with"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {mine.length === 0 ? (
        <p>No registrations found. <Link to="/events" className="underline">Browse events</Link> and register for one.</p>
      ) : (
        <div className="space-y-3">
          {mine.map((r) => {
            const event = events.find((e) => e.id === r.eventId);
            return (
              <div key={r.id} className="card flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold">{event ? event.title : "Event removed"}</h3>
                  {event && <p className="text-sm">{formatDate(event.date)}, {event.time} at {event.venue}</p>}
                  <p className="text-sm text-slate-600">Registered as {r.name} ({r.rollNo})</p>
                </div>
                <button className="btn btn-outline" onClick={() => cancel(r.id)}>Cancel registration</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
