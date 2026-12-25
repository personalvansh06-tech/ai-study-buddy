
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Dashboard = () => {
  const [noteCount, setNoteCount] = useState(null);

  useEffect(() => {
    let isCurrent = true;
    api.get("/notes")
      .then((response) => {
        if (isCurrent) setNoteCount(response.data.data.length);
      })
      .catch(() => {
        if (isCurrent) setNoteCount(0);
      });
    return () => { isCurrent = false; };
  }, []);

  return (
    <section>
      <div className="overflow-hidden rounded-[1.75rem] bg-[#18372f] px-6 py-10 text-white sm:px-10 sm:py-14">
        <p className="text-xs font-bold uppercase text-[#d7ee8b]">A calmer way to study</p>
        <div className="mt-5 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <h1 className="max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">Make room for what you’re learning.</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/70">Collect key ideas, revisit them, and keep your learning moving.</p>
            <Link to="/create-note" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#d7ee8b] px-5 py-3 text-sm font-semibold text-[#18372f] transition hover:bg-white">Write a note <span aria-hidden="true">→</span></Link>
          </div>
          <div className="min-w-36 rounded-2xl border border-white/15 bg-white/5 p-5">
            <p className="text-xs font-medium text-white/65">In your library</p>
            <p className="mt-2 font-serif text-4xl font-semibold">{noteCount === null ? "–" : noteCount}</p>
            <Link to="/notes" className="mt-3 inline-block text-sm text-[#d7ee8b] underline underline-offset-4">View notes</Link>
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link to="/notes" className="group rounded-2xl border border-[#dce4d9] bg-white p-6 transition hover:border-[#8aa88c]">
          <span className="text-xs font-bold uppercase text-[#67814a]">Review</span>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#18372f]">Open your notes <span className="text-[#e98760] transition group-hover:translate-x-1">→</span></h2>
          <p className="mt-2 text-sm text-[#66716b]">Pick up where you left off.</p>
        </Link>
        <Link to="/create-note" className="group rounded-2xl border border-[#dce4d9] bg-white p-6 transition hover:border-[#e9a88e]">
          <span className="text-xs font-bold uppercase text-[#a75e43]">Capture</span>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#18372f]">Save a new idea <span className="text-[#e98760] transition group-hover:translate-x-1">→</span></h2>
          <p className="mt-2 text-sm text-[#66716b]">Turn a useful thought into a note.</p>
        </Link>
      </div>
    </section>
  )
}

export default Dashboard
