export const CATEGORIES = ["Technical", "Cultural", "Sports", "Workshop", "Seminar"];

// Keys used in Local Storage
export const KEYS = { events: "ces_events", registrations: "ces_registrations", student: "ces_student" };

export const formatDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const isUpcoming = (event) => event.date >= new Date().toISOString().slice(0, 10);

export const countFor = (registrations, eventId) =>
  registrations.filter((r) => r.eventId === eventId).length;

export const byDate = (a, b) => a.date.localeCompare(b.date);
