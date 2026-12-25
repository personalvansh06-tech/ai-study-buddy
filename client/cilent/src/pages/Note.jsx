import { useState, useEffect } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import NoteCard from "../components/NoteCard";

function Notes() {

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const response = await api.get("/notes");
                setNotes(response.data.data);
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to fetch notes. Check that the server is running.");
            } finally {
                setLoading(false);
            }
        };

        fetchNotes();
    }, []);

    const handleDelete = async (id) => {
        setDeletingId(id);
        setError("");
        try {
            await api.delete(`/notes/${id}`);
            setNotes((previousNotes) => previousNotes.filter((note) => note._id !== id));
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Unable to delete this note.");
        } finally {
            setDeletingId("");
        }
    };

    return (
        <section>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-xs font-bold uppercase text-[#67814a]">Your library</p>
                    <h1 className="font-serif text-4xl font-semibold text-[#18372f]">My notes</h1>
                    <p className="mt-2 text-sm text-[#66716b]">{notes.length} {notes.length === 1 ? "note" : "notes"}</p>
                </div>
                <Link to="/create-note" className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#28634d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#18372f]">Create a note <span aria-hidden="true">+</span></Link>
            </div>
            {error && <p role="alert" className="mb-5 rounded-xl border border-[#f1c7bb] bg-[#fff0eb] px-4 py-3 text-sm text-[#913f30]">{error}</p>}
            {loading ? (
                <p className="rounded-2xl border border-[#dce4d9] bg-white px-6 py-10 text-center text-[#66716b]">Loading your notes...</p>
            ) : notes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#b9c9b8] bg-white/70 px-6 py-14 text-center">
                    <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#edf4d8] text-2xl text-[#49622a]">+</span>
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-[#18372f]">Start your study library</h2>
                    <p className="mt-2 text-sm text-[#66716b]">Capture a concept while it is fresh.</p>
                    <Link to="/create-note" className="mt-5 inline-flex rounded-xl bg-[#28634d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#18372f]">Write your first note</Link>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2">
                    {notes.map((note) => <NoteCard key={note._id} note={note} onDelete={handleDelete} isDeleting={deletingId === note._id} />)}
                </div>
            )}
        </section>
    );
}

export default Notes;