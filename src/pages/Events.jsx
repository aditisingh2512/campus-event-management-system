import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import EventCard from "../components/EventCard";
import sampleEvents from "../data/sampleEvents";
import { KEYS, CATEGORIES, countFor, byDate } from "../utils";

export default function Events() {
  const [events] = useLocalStorage(KEYS.events, sampleEvents);
  const [registrations] = useLocalStorage(KEYS.registrations, []);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = events
    .filter((e) => category === "All" || e.category === category)
    .filter((e) => (e.title + " " + e.venue).toLowerCase().includes(search.toLowerCase()))
    .sort(byDate);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-4">All events</h1>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          className="input"
          placeholder="Search by title or venue"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input sm:w-48" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p>No events match your search. Try a different word or category.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <EventCard key={e.id} event={e} registered={countFor(registrations, e.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
