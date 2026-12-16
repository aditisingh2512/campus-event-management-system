import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Each page is loaded only when its route is opened (lazy loading)
const Home = lazy(() => import("./pages/Home"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const Register = lazy(() => import("./pages/Register"));
const MyRegistrations = lazy(() => import("./pages/MyRegistrations"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const EventForm = lazy(() => import("./pages/EventForm"));

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <Suspense fallback={<p className="text-center">Loading...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/events/:id/register" element={<Register />} />
            <Route path="/my-registrations" element={<MyRegistrations />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/events/new" element={<EventForm />} />
            <Route path="/admin/events/:id/edit" element={<EventForm />} />
            <Route path="*" element={<p>Page not found.</p>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      </div>
    </BrowserRouter>
  );
}
