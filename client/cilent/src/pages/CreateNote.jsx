import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateNote() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            await api.post("/notes", { title, content });
            navigate("/notes");
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Unable to create the note. Check that the server is running.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="mx-auto max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase text-[#67814a]">Capture an idea</p>
            <h1 className="font-serif text-4xl font-semibold text-[#18372f]">Create a note</h1>
            <p className="mt-2 text-sm text-[#66716b]">Keep the useful bits close for your next study session.</p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-[#dce4d9] bg-white p-6 shadow-[0_8px_24px_rgba(27,52,43,0.04)] sm:p-8">
                <label className="block text-sm font-semibold text-[#30433a]" htmlFor="note-title">
                    Title
                    <input id="note-title" className="mt-2 block w-full rounded-xl border border-[#cbd6ca] bg-[#fbfcfa] px-4 py-3 font-normal outline-none transition placeholder:text-[#8a958e] focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10" type="text" placeholder="e.g. React state" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} required />
                </label>
                <label className="block text-sm font-semibold text-[#30433a]" htmlFor="note-content">
                    Note
                    <textarea id="note-content" className="mt-2 block min-h-52 w-full resize-y rounded-xl border border-[#cbd6ca] bg-[#fbfcfa] px-4 py-3 font-normal leading-6 outline-none transition placeholder:text-[#8a958e] focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10" placeholder="Write what you want to remember..." value={content} onChange={(event) => setContent(event.target.value)} required />
                </label>
                {error && <p role="alert" className="rounded-xl border border-[#f1c7bb] bg-[#fff0eb] px-4 py-3 text-sm text-[#913f30]">{error}</p>}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button className="rounded-xl bg-[#28634d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#18372f] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={saving}>{saving ? "Saving..." : "Save note"}</button>
                    <button className="rounded-xl px-4 py-3 text-sm font-semibold text-[#58645e] hover:bg-[#f2f5ef]" type="button" onClick={() => navigate("/notes")}>Cancel</button>
                </div>
            </form>
        </section>
    );
}

export default CreateNote;