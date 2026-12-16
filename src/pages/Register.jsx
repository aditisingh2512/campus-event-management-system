import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import sampleEvents from "../data/sampleEvents";
import { KEYS, countFor } from "../utils";

export default function Register() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [events] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations, setRegistrations] = useLocalStorage(KEYS.registrations, []);
  const [, setStudent] = useLocalStorage(KEYS.student, { name: "", email: "" });
  const [form, setForm] = useState({ name: "", email: "", rollNo: "", phone: "" });
  const [error, setError] = useState("");

  const event = events.find((e) => String(e.id) === id);
  if (!event) return <p>This event was not found. <Link to="/events" className="underline">Back to all events</Link></p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();

    if (!form.name.trim() || !email || !form.rollNo.trim()) {
      setError("Please fill in your name, email and roll number.");
      return;
    }
    if (countFor(registrations, event.id) >= event.seats) {
      setError("Sorry, this event is now full.");
      return;
    }
    if (registrations.some((r) => r.eventId === event.id && r.email === email)) {
      setError("This email is already registered for this event.");
      return;
    }

    setRegistrations([...registrations, { id: Date.now(), eventId: event.id, ...form, email }]);
    setStudent({ name: form.name.trim(), email });
    navigate("/my-registrations");
  };

  return (
    <div className="card max-w-lg">
      <h1 className="font-display text-2xl font-bold">Register for {event.title}</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input className="input" name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
        <input className="input" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input className="input" name="rollNo" placeholder="Roll number" value={form.rollNo} onChange={handleChange} />
        <input className="input" name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} />
        {error && <p className="text-crimson font-semibold">{error}</p>}
        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary">Confirm registration</button>
          <Link to={`/events/${event.id}`} className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
