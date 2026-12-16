export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white border-t-4 border-gold">
      <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div>
          <p className="font-display text-lg font-bold">Campus Event Management System</p>
          <p className="text-slate-300">Bringing Campus Events Together.</p>
        </div>
        <p className="text-sm text-slate-300">
          &copy; {year} Campus Event Management System. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
