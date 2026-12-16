import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import sampleEvents from "../data/sampleEvents";
import { KEYS, CATEGORIES } from "../utils";

const emptyEvent = { title: "", category: "Technical", date: "", time: "", venue: "", seats: 50, description: "" };

// Same form is used for adding (/admin/events/new) and editing (/admin/events/:id/edit)
export default function EventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [events, setEvents] = useLocalStorage(KEYS.events, sampleEvents);
  const existing = events.find((e) => String(e.id) === id);
  const [form, setForm] = useState(existing || emptyEvent);
  const [error, setError] = useState("");

  if (id && !existing) return <p>This event was not found. <Link to="/admin" className="underline">Back to admin</Link></p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date || !form.time || !form.venue.trim() || Number(form.seats) < 1) {
      setError("Please fill in the title, date, time, venue and a seat count of at least 1.");
      return;
    }
    const cleaned = { ...form, seats: Number(form.seats) };

    if (existing) {
      setEvents(events.map((ev) => (ev.id === existing.id ? cleaned : ev)));
    } else {
      setEvents([...events, { ...cleaned, id: Date.now() }]);
    }
    navigate("/admin");
  };

  return (
    <div className="card max-w-lg">
      <h1 className="font-display text-2xl font-bold">{existing ? "Edit event" : "Add event"}</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input className="input" name="title" placeholder="Event title" value={form.title} onChange={handleChange} />
        <select className="input" name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" type="date" name="date" value={form.date} onChange={handleChange} />
          <input className="input" type="time" name="time" value={form.time} onChange={handleChange} />
        </div>
        <input className="input" name="venue" placeholder="Venue" value={form.venue} onChange={handleChange} />
        <input className="input" type="number" min="1" name="seats" placeholder="Total seats" value={form.seats} onChange={handleChange} />
        <textarea className="input" rows="4" name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        {error && <p className="text-crimson font-semibold">{error}</p>}
        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary">{existing ? "Save changes" : "Add event"}</button>
          <Link to="/admin" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
