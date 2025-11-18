import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserList from "./Components/UserList";
import UserForm from "./Components/UserForm";
import UserDetails from "./Components/UserDetails";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="pointer-events-none fixed inset-0 opacity-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(236,72,153,0.12),_transparent_55%)]" />
        </div>

        <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-12 pt-10 sm:px-8">
          <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur">
            <div className="flex flex-col gap-1">
              <p className="text-xs uppercase tracking-[0.5em] text-sky-300">Control Center</p>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                User Management
              </h1>
              <p className="text-sm text-slate-300 sm:text-base">
                Manage, check, and organize user profiles from one easy dashboard.
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <Link className="rounded-full border border-white/10 px-4 py-1.5 text-white transition hover:border-white/30 hover:bg-white/10" to="/">
                Dashboard
              </Link>
              <Link className="rounded-full border border-white/10 px-4 py-1.5 transition hover:border-white/30 hover:bg-white/10" to="/create">
                New User
              </Link>
            </nav>
          </header>

          <main className="flex-1 space-y-6 pb-8">
            {/* Route to handle navigation between pages */}
            <Routes>
              <Route path="/" element={<UserList />} />
              <Route path="/create" element={<UserForm />} />
              <Route path="/edit/:id" element={<UserForm />} />
              <Route path="/user/:id" element={<UserDetails />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
